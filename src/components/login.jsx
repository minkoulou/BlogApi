import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Link } from "react-router-dom";
import StarBurst from "@/components/bg-anim"

export function Login({
  className,
  ...props
}) {
  return (
    <form className={cn("flex flex-col gap-6", className)} {...props}>

    <div className="absolute inset-0 -z-10 rounded-2xl overflow-hidden">
    <StarBurst color="#a855f7" starCount={20} speed={10} />
  </div>

      <FieldGroup className="max-w-xl m-auto  flex justify-center items-center p-4 bg-blue-400/10 translate-y-[60%] rounded-2xl shadow-xs shadow-blue-400">

        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold text-blue-100">connection</h1>

        </div>

        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="m@example.com"
            required
            className="bg-background" />
        </Field>

        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input id="password" type="password" required className="bg-background" />
          <FieldDescription>
            Must be at least 8 characters long.
          </FieldDescription>
        </Field>

        <Field>
          <Button type="submit">Se connecter</Button>
            </Field>
        <FieldSeparator>
           vous n'avez pas de compte : <Link to={"/"} className="text-blue-500 underline">Creer un nouveau compte</Link>
        </FieldSeparator>
        <Field>
        </Field>

      </FieldGroup>

    </form>
  );
}
