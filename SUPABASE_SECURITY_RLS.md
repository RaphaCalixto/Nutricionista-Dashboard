# Segurança de Banco de Dados — Row-Level Security (RLS) no Supabase

Execute o script SQL abaixo no **SQL Editor do Supabase** para garantir isolamento multi-tenant real no banco de dados (impedindo que qualquer usuário acesse, altere ou exclua prontuários de outro nutricionista mesmo fazendo requisições diretas à API REST do Supabase).

```sql
-- ============================================================
-- 1. ATIVAR ROW-LEVEL SECURITY (RLS) EM TODAS AS TABELAS
-- ============================================================
ALTER TABLE IF EXISTS public.patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.anamnesis ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.anthropometry ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.diet_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.supplements ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.custom_foods ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.clinic_profiles ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- 2. POLÍTICAS ESTRITAS BASEADAS EM auth.uid()
-- ============================================================

-- PATIENTS
DROP POLICY IF EXISTS "patients_owner_all" ON public.patients;
CREATE POLICY "patients_owner_all" ON public.patients
  FOR ALL
  USING (owner_id::text = auth.uid()::text)
  WITH CHECK (owner_id::text = auth.uid()::text);

-- APPOINTMENTS
DROP POLICY IF EXISTS "appointments_owner_all" ON public.appointments;
CREATE POLICY "appointments_owner_all" ON public.appointments
  FOR ALL
  USING (owner_id::text = auth.uid()::text)
  WITH CHECK (owner_id::text = auth.uid()::text);

-- SUB-TABELAS DE PRONTUÁRIO (validadas via dono do paciente)
DROP POLICY IF EXISTS "anamnesis_owner_all" ON public.anamnesis;
CREATE POLICY "anamnesis_owner_all" ON public.anamnesis
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.patients p
      WHERE p.id = anamnesis.patient_id AND p.owner_id::text = auth.uid()::text
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.patients p
      WHERE p.id = anamnesis.patient_id AND p.owner_id::text = auth.uid()::text
    )
  );

DROP POLICY IF EXISTS "anthropometry_owner_all" ON public.anthropometry;
CREATE POLICY "anthropometry_owner_all" ON public.anthropometry
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.patients p
      WHERE p.id = anthropometry.patient_id AND p.owner_id::text = auth.uid()::text
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.patients p
      WHERE p.id = anthropometry.patient_id AND p.owner_id::text = auth.uid()::text
    )
  );

DROP POLICY IF EXISTS "diet_plans_owner_all" ON public.diet_plans;
CREATE POLICY "diet_plans_owner_all" ON public.diet_plans
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.patients p
      WHERE p.id = diet_plans.patient_id AND p.owner_id::text = auth.uid()::text
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.patients p
      WHERE p.id = diet_plans.patient_id AND p.owner_id::text = auth.uid()::text
    )
  );

DROP POLICY IF EXISTS "supplements_owner_all" ON public.supplements;
CREATE POLICY "supplements_owner_all" ON public.supplements
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.patients p
      WHERE p.id = supplements.patient_id AND p.owner_id::text = auth.uid()::text
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.patients p
      WHERE p.id = supplements.patient_id AND p.owner_id::text = auth.uid()::text
    )
  );

-- CUSTOM FOODS (coluna owner_id)
DROP POLICY IF EXISTS "custom_foods_owner_all" ON public.custom_foods;
CREATE POLICY "custom_foods_owner_all" ON public.custom_foods
  FOR ALL
  USING (owner_id::text = auth.uid()::text)
  WITH CHECK (owner_id::text = auth.uid()::text);

-- CLINIC PROFILES (suporta user_id ou owner_id automaticamente)
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'clinic_profiles' AND column_name = 'user_id'
  ) THEN
    EXECUTE 'DROP POLICY IF EXISTS "clinic_profiles_owner_all" ON public.clinic_profiles';
    EXECUTE 'CREATE POLICY "clinic_profiles_owner_all" ON public.clinic_profiles FOR ALL USING (user_id::text = auth.uid()::text) WITH CHECK (user_id::text = auth.uid()::text)';
  ELSIF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'clinic_profiles' AND column_name = 'owner_id'
  ) THEN
    EXECUTE 'DROP POLICY IF EXISTS "clinic_profiles_owner_all" ON public.clinic_profiles';
    EXECUTE 'CREATE POLICY "clinic_profiles_owner_all" ON public.clinic_profiles FOR ALL USING (owner_id::text = auth.uid()::text) WITH CHECK (owner_id::text = auth.uid()::text)';
  END IF;
END $$;

-- ============================================================
-- 3. CUPONS PROMOCIONAIS NO SERVIDOR (ANTI-BYPASS NO CONSOLE)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.promo_coupons (
  code TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  duration_days INTEGER NOT NULL CHECK (duration_days > 0 AND duration_days <= 3650),
  active BOOLEAN NOT NULL DEFAULT true,
  max_uses INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.promo_coupon_redemptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  coupon_code TEXT NOT NULL REFERENCES public.promo_coupons(code) ON DELETE CASCADE,
  redeemed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ NOT NULL,
  UNIQUE (user_id, coupon_code)
);

ALTER TABLE public.promo_coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.promo_coupon_redemptions ENABLE ROW LEVEL SECURITY;

-- Nenhum usuário lê a tabela de cupons diretamente (somente via RPC segura)
DROP POLICY IF EXISTS "redemptions_select_own" ON public.promo_coupon_redemptions;
CREATE POLICY "redemptions_select_own" ON public.promo_coupon_redemptions
  FOR SELECT
  USING (user_id = auth.uid());

CREATE OR REPLACE FUNCTION public.redeem_promo_coupon(p_code TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user_id UUID := auth.uid();
  v_coupon RECORD;
  v_expires TIMESTAMPTZ;
BEGIN
  IF v_user_id IS NULL THEN
    RETURN jsonb_build_object('success', false, 'message', 'Autenticação obrigatória.');
  END IF;

  SELECT * INTO v_coupon
  FROM public.promo_coupons
  WHERE code = upper(trim(p_code)) AND active = true;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('success', false, 'message', 'Cupom inválido ou expirado.');
  END IF;

  IF EXISTS (
    SELECT 1 FROM public.promo_coupon_redemptions
    WHERE user_id = v_user_id AND coupon_code = v_coupon.code
  ) THEN
    RETURN jsonb_build_object('success', false, 'message', 'Este cupom já foi utilizado nesta conta.');
  END IF;

  v_expires := now() + make_interval(days => v_coupon.duration_days);

  INSERT INTO public.promo_coupon_redemptions (user_id, coupon_code, expires_at)
  VALUES (v_user_id, v_coupon.code, v_expires);

  RETURN jsonb_build_object(
    'success', true,
    'code', v_coupon.code,
    'label', v_coupon.label,
    'duration_days', v_coupon.duration_days,
    'expires_at', v_expires
  );
END;
$$;

REVOKE ALL ON FUNCTION public.redeem_promo_coupon(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.redeem_promo_coupon(TEXT) TO authenticated;
```

## Variáveis de Ambiente no Servidor PHP (Hostinger / Apache)
Configure no painel da hospedagem (nunca no código-fonte):
- `RESEND_API_KEY`
- `ASAAS_API_KEY`
- `ASAAS_WEBHOOK_SECRET`
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
