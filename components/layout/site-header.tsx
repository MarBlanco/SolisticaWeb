import { ChevronDown, Heart, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import Link from "next/link";
import { IconButton } from "@/components/ui/icon-button";

const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Tienda", href: "/tienda" },
  { label: "Categorías", href: "#categorias", hasMenu: true },
  { label: "Ocasiones", href: "#ocasiones", hasMenu: true },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Contacto", href: "/contacto" }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-white/96 shadow-sm backdrop-blur-xl">
      <div className="container-page flex min-h-[72px] items-center justify-between gap-5">
        <Link href="/" className="font-serif text-3xl font-semibold italic tracking-normal text-violet" aria-label="Ir al inicio de Regalarte">
          Regalarte
        </Link>
        <nav aria-label="Navegación principal" className="hidden items-center gap-7 text-xs font-bold uppercase tracking-[0.04em] text-neutral-700 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="inline-flex items-center gap-1 transition-colors duration-200 hover:text-violet">
              {item.label}
              {item.hasMenu ? <ChevronDown aria-hidden="true" className="size-3" /> : null}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <form action="/tienda" className="relative hidden xl:block" role="search">
            <label htmlFor="header-search" className="sr-only">Buscar productos</label>
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-500" />
            <input id="header-search" name="q" placeholder="Buscar productos..." className="h-11 w-64 rounded-full border border-border bg-background pl-10 pr-4 text-sm transition-colors duration-200 placeholder:text-neutral-500 hover:border-neutral-300 focus:border-violet" />
          </form>
          <IconButton href="/login?callbackUrl=%2Fmi-cuenta%2Ffavoritos" label="Ver favoritos">
            <Heart aria-hidden="true" className="size-4" />
          </IconButton>
          <IconButton href="/login?callbackUrl=%2Fcarrito" label="Ver carrito" className="relative">
            <ShoppingBag aria-hidden="true" className="size-4" />
            <span className="absolute -right-1 -top-1 inline-flex size-4 items-center justify-center rounded-full bg-violet text-[10px] font-bold text-white">0</span>
          </IconButton>
          <IconButton href="/login" label="Ingresar a mi cuenta">
            <UserRound aria-hidden="true" className="size-4" />
          </IconButton>
        </div>
        <details className="group relative md:hidden">
          <summary className="inline-flex size-11 cursor-pointer list-none items-center justify-center rounded-full border border-border bg-white [&::-webkit-details-marker]:hidden" aria-label="Abrir menú">
            <Menu aria-hidden="true" className="size-5 group-open:hidden" />
            <X aria-hidden="true" className="hidden size-5 group-open:block" />
          </summary>
          <div className="absolute right-0 top-14 w-[min(82vw,320px)] rounded-panel border border-border bg-white p-4 shadow-soft">
            <nav aria-label="Navegación móvil" className="grid gap-2 text-sm font-semibold">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-token px-3 py-3 hover:bg-muted">
                  {item.label}
                </Link>
              ))}
              <Link href="/login" className="rounded-token px-3 py-3 text-violet hover:bg-muted">
                Ingresar
              </Link>
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}