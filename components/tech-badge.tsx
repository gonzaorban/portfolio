import type { IconType } from "react-icons"
import {
  SiBurpsuite,
  SiCloudflare,
  SiCypress,
  SiDjango,
  SiDocker,
  SiFastapi,
  SiGithub,
  SiGithubactions,
  SiHashcat,
  SiJest,
  SiJsonwebtokens,
  SiKalilinux,
  SiKeycloak,
  SiLinux,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiOwasp,
  SiPostgresql,
  SiRailway,
  SiRedis,
  SiSupabase,
  SiPython,
  SiQiskit,
  SiReact,
  SiTailwindcss,
  SiTypeorm,
  SiTypescript,
  SiVercel,
  SiWireshark,
} from "react-icons/si"

/* Logos de tecnologias (Simple Icons, via react-icons) con su color de marca.
   Sin color = la marca es negra o muy oscura: se usa el color de texto del
   badge para que se vea en ambos temas. Las tecnologias que no estan aca se
   muestran solo con el nombre; para sumar una, agregala con el mismo nombre
   que se usa en los datos. */
const logos: Record<string, { icon: IconType; color?: string }> = {
  // Lenguajes
  Python: { icon: SiPython, color: "#3776AB" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  // Computacion cuantica
  // El violeta oficial de Qiskit (#6929C4) casi no se ve sobre fondo oscuro; se usa uno mas claro
  Qiskit: { icon: SiQiskit, color: "#8A3FFC" },
  // Backend
  NestJS: { icon: SiNestjs, color: "#E0234E" },
  // El verde oficial de Django (#092E20) no se ve sobre fondo oscuro; se usa el verde claro de su sitio
  // "Django ORM" queda sin logo a proposito: compartiria el de Django y se veria duplicado
  Django: { icon: SiDjango, color: "#44B78B" },
  FastAPI: { icon: SiFastapi, color: "#009688" },
  TypeORM: { icon: SiTypeorm, color: "#FE0803" },
  // Frontend
  "Next.js": { icon: SiNextdotjs },
  React: { icon: SiReact, color: "#61DAFB" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  // Bases de datos
  PostgreSQL: { icon: SiPostgresql, color: "#4169E1" },
  Redis: { icon: SiRedis, color: "#FF4438" },
  MySQL: { icon: SiMysql, color: "#4479A1" },
  Supabase: { icon: SiSupabase, color: "#3FCF8E" },
  // Testing
  Jest: { icon: SiJest, color: "#C21325" },
  Cypress: { icon: SiCypress, color: "#69D3A7" },
  // DevOps
  Docker: { icon: SiDocker, color: "#2496ED" },
  "GitHub Actions": { icon: SiGithubactions, color: "#2088FF" },
  GHCR: { icon: SiGithub },
  Vercel: { icon: SiVercel },
  Railway: { icon: SiRailway },
  Cloudflare: { icon: SiCloudflare, color: "#F38020" },
  Linux: { icon: SiLinux, color: "#FCC624" },
  NGINX: { icon: SiNginx, color: "#009639" },
  // Seguridad
  JWT: { icon: SiJsonwebtokens },
  "JWT/OAuth2": { icon: SiJsonwebtokens },
  Keycloak: { icon: SiKeycloak },
  "Kali Linux": { icon: SiKalilinux, color: "#557C94" },
  Wireshark: { icon: SiWireshark, color: "#1679A7" },
  "Burp Suite": { icon: SiBurpsuite, color: "#FF6633" },
  "OWASP Top 10": { icon: SiOwasp },
  Hashcat: { icon: SiHashcat },
  // OpenSSL queda sin logo: el suyo es solo el nombre en letra chica y no se lee
}

export function hasTechLogo(name: string) {
  return name in logos
}

// Solo el logo, grande y sin recuadro; el nombre aparece como tooltip al pasar el
// mouse y queda disponible para lectores de pantalla
export function TechLogo({ name }: { name: string }) {
  const logo = logos[name]
  if (!logo) return null
  return (
    <span role="img" aria-label={name} data-name={name} className="tech-logo">
      <logo.icon aria-hidden="true" className="h-8 w-8" style={logo.color ? { color: logo.color } : undefined} />
    </span>
  )
}

/* Lista de tecnologias como logos: los que tienen logo se muestran solo como
   logo grande (el nombre aparece al pasar el mouse); los que no, como texto
   suelto debajo. Se usa en las franjas y en la seccion Stack. */
export function TechLogoList({ items }: { items: string[] }) {
  const withLogo = items.filter(hasTechLogo)
  const withoutLogo = items.filter((item) => !hasTechLogo(item))
  return (
    <div className="space-y-4">
      {withLogo.length > 0 && (
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-4">
          {withLogo.map((tech) => (
            <li key={tech}>
              <TechLogo name={tech} />
            </li>
          ))}
        </ul>
      )}
      {withoutLogo.length > 0 && (
        <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
          {withoutLogo.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
