import { FormValidation } from '../types';

// 공통 유효성 검사 함수들
export const validators = {
  required: (value: any) => {
    if (value === null || value === undefined || value === '') {
      return '필수 입력 항목입니다.';
    }
    return null;
  },

  email: (value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      return '올바른 이메일 형식이 아닙니다.';
    }
    return null;
  },

  minLength: (minLength: number) => (value: string) => {
    if (value.length < minLength) {
      return `최소 ${minLength}자 이상 입력해주세요.`;
    }
    return null;
  },

  maxLength: (maxLength: number) => (value: string) => {
    if (value.length > maxLength) {
      return `최대 ${maxLength}자까지 입력 가능합니다.`;
    }
    return null;
  },

  pattern: (pattern: RegExp, message: string) => (value: string) => {
    if (!pattern.test(value)) {
      return message;
    }
    return null;
  },

  numeric: (value: string) => {
    if (!/^\d+$/.test(value)) {
      return '숫자만 입력해주세요.';
    }
    return null;
  },

  phone: (value: string) => {
    const phoneRegex = /^01[016789]-?\d{3,4}-?\d{4}$/;
    if (!phoneRegex.test(value)) {
      return '올바른 휴대폰 번호 형식이 아닙니다.';
    }
    return null;
  },

  password: (value: string) => {
    if (value.length < 8) {
      return '비밀번호는 최소 8자 이상이어야 합니다.';
    }
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)) {
      return '비밀번호는 대문자, 소문자, 숫자를 포함해야 합니다.';
    }
    return null;
  },

  confirmPassword: (originalPassword: string) => (value: string) => {
    if (value !== originalPassword) {
      return '비밀번호가 일치하지 않습니다.';
    }
    return null;
  },
};

// 폼 유효성 검사 헬퍼
export const validateForm = <T extends Record<string, any>>(
  data: T,
  rules: Record<keyof T, Array<(value: any) => string | null>>
): FormValidation => {
  const errors: Record<string, string> = {};
  let isValid = true;

  Object.keys(rules).forEach((field) => {
    const fieldRules = rules[field as keyof T];
    const value = data[field as keyof T];

    for (const rule of fieldRules) {
      const error = rule(value);
      if (error) {
        errors[field] = error;
        isValid = false;
        break; // 첫 번째 에러에서 중단
      }
    }
  });

  return { isValid, errors };
};

// 실시간 유효성 검사를 위한 훅 생성기
export const createValidationHook = <T extends Record<string, any>>(
  initialData: T,
  rules: Record<keyof T, Array<(value: any) => string | null>>
) => {
  return () => {
    const [data, setData] = useState(initialData);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [touched, setTouched] = useState<Record<string, boolean>>({});

    const updateField = (field: keyof T, value: any) => {
      const newData = { ...data, [field]: value };
      setData(newData);

      // 해당 필드만 유효성 검사
      const fieldRules = rules[field];
      for (const rule of fieldRules) {
        const error = rule(value);
        if (error) {
          setErrors(prev => ({ ...prev, [field]: error }));
          break;
        } else {
          setErrors(prev => {
            const newErrors = { ...prev };
            delete newErrors[field as string];
            return newErrors;
          });
        }
      }
    };

    const markFieldAsTouched = (field: keyof T) => {
      setTouched(prev => ({ ...prev, [field]: true }));
    };

    const validateAll = (): FormValidation => {
      const validation = validateForm(data, rules);
      setErrors(validation.errors);
      
      // 모든 필드를 터치됨으로 표시
      const allTouched = Object.keys(data).reduce((acc, key) => {
        acc[key] = true;
        return acc;
      }, {} as Record<string, boolean>);
      setTouched(allTouched);

      return validation;
    };

    const reset = () => {
      setData(initialData);
      setErrors({});
      setTouched({});
    };

    return {
      data,
      errors,
      touched,
      updateField,
      markFieldAsTouched,
      validateAll,
      reset,
      isValid: Object.keys(errors).length === 0,
    };
  };
};