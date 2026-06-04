import Link from "next/link";

const footerGroups = [
  { title: "Comprar", links: ["Tienda", "Velas", "Tazas", "Regalos empresariales"] },
  { title: "Ayuda", links: ["Envíos", "Retiro en local", "Cambios", "Contacto"] },
  { title: "Regalarte", links: ["Sobre la tienda", "Packaging", "Newsletter", "Legales"] }
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="container-page grid gap-10 py-12 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <Link href="/" className="font-serif text-3xl font-semibold italic text-violet" aria-label="Regalarte inicio">
            Regalarte
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-neutral-600">
            Regalos premium con curaduría, packaging cuidado, envíos a toda Argentina y retiro en local.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h2 className="text-sm font-semibold">{group.title}</h2>
              <ul className="mt-4 grid gap-3 text-sm text-neutral-600">
                {group.links.map((link) => (
                  <li key={link}>
                    <Link href="/tienda" className="hover:text-violet">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="container-page border-t border-border py-5 text-xs text-neutral-500">
        © 2026 Regalarte. Pago procesado exclusivamente por Mercado Pago. Regalarte no almacena datos de tarjetas.
      </div>
    </footer>
  );
}