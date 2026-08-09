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

export function Login({
  className,
  ...props
}) {
  return (
    <form className={cn("flex flex-col gap-6", className)} {...props}>

      <FieldGroup className="max-w-xl m-auto  flex justify-center items-center bg-blue-300 p-4 translate-y-[10%] rounded-2xl">

        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Sign in</h1>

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
           vous n'avez pas de compte : <Link to={"/"} className="text-blue-400 underline">Creer un nouveau compte</Link>
        </FieldSeparator>
        <Field>
        </Field>

      </FieldGroup>

    </form>
  );
}
