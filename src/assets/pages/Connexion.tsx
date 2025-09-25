import { LoginForm } from "@/components/login-form";
import { useAppSelector } from "@/hooks/hooks";
import { loginUser } from "@/slices/authSlice";
import type { AppDispatch } from "@/store";
import type { LoginCredentials } from "@/types";
import { GalleryVertical } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function Connexion() {

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { isAuthenticated, error } = useAppSelector((state) => state.auth)

  const [credentials, setCredentials] = useState<LoginCredentials>({
    username: "",
    password: ""
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!credentials.username || !credentials.password) return;

    console.log("Connexion avec", credentials);
    const result = await dispatch(loginUser(credentials)).unwrap();
    console.log("connexion réussie", result)
  }

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/expanse');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="#" className="flex items-center gap-2 font-medium">
            <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
              <GalleryVertical className="size-4" />
            </div>
            EXPANSE
          </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <LoginForm
              values={credentials}
              onChange={handleInputChange}
              onSubmit={handleSubmit}
              error={error}
            />
          </div>
        </div>
      </div>
      <div className="bg-muted relative hidden lg:block">
        <img
          src="/placeholder2.png"
          alt="Image"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  )
}
