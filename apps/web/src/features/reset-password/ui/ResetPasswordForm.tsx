import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";
import { useState, useMemo } from "react";
import { useResetPassword } from "../model/useResetPassword";

interface PasswordValidation {
  minLength: boolean;
  hasUppercase: boolean;
  hasNumber: boolean;
  hasSpecial: boolean;
  isValid: boolean;
}

const validatePassword = (pwd: string): PasswordValidation => {
  const minLength = pwd.length >= 8;
  const hasUppercase = /[A-Z]/.test(pwd);
  const hasNumber = /[0-9]/.test(pwd);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(pwd);
  return { minLength, hasUppercase, hasNumber, hasSpecial, isValid: minLength && hasUppercase && hasNumber && hasSpecial };
};

export const ResetPasswordForm = () => {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [valError, setValError] = useState("");
  const [didSubmit, setDidSubmit] = useState(false);
  const { status, error, updatePassword } = useResetPassword();

  const passwordValidation = useMemo(() => validatePassword(password), [password]);

  const handleSubmit = async () => {
    setDidSubmit(true);
    setValError("");
    if (!passwordValidation.isValid) {
      setValError("Cumple todos los requisitos de seguridad.");
      return;
    }
    if (password !== confirm) {
      setValError("Las contraseñas no coinciden.");
      return;
    }
    await updatePassword(password);
  };

  if (status === "loading") {
    return (
      <p style={{ textAlign: "center", color: "#64748B" }}>
        Verificando link...
      </p>
    );
  }

  if (status === "success") {
    return (
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: "64px", marginBottom: "16px" }}>✅</div>
        <h3 style={{ color: "#059669", marginBottom: "8px" }}>
          ¡Contraseña actualizada!
        </h3>
        <p style={{ color: "#64748B" }}>
          Regresa a la app móvil e inicia sesión con tu nueva contraseña.
        </p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Input
        label="Nueva contraseña"
        type="password"
        value={password}
        onChange={setPassword}
        placeholder="Mínimo 8 caracteres"
      />
      {password.length > 0 && (
        <ul style={{ margin: 0, paddingLeft: "20px", fontSize: "13px", color: "#64748B", marginTop: "-8px" }}>
          <li style={{ color: passwordValidation.minLength ? "#059669" : "#64748B" }}>Mínimo 8 caracteres</li>
          <li style={{ color: passwordValidation.hasUppercase ? "#059669" : "#64748B" }}>Una mayúscula</li>
          <li style={{ color: passwordValidation.hasNumber ? "#059669" : "#64748B" }}>Un número</li>
          <li style={{ color: passwordValidation.hasSpecial ? "#059669" : "#64748B" }}>Un carácter especial</li>
        </ul>
      )}
      <Input
        label="Confirmar contraseña"
        type="password"
        value={confirm}
        onChange={setConfirm}
        placeholder="Repite tu contraseña"
      />
      {(valError || (didSubmit && error)) && (
        <p style={{ color: "#DC2626", fontSize: "14px", margin: 0 }}>
          {valError || (didSubmit ? error : null)}
        </p>
      )}
      <Button onClick={handleSubmit} isLoading={status === "updating"}>
        Actualizar contraseña
      </Button>
    </div>
  );
}; 
