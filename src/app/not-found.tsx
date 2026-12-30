import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/icons";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Nav />
      <main>
        <section className="sec" style={{ minHeight: "56vh", display: "flex", alignItems: "center" }}>
          <div className="wrap" style={{ textAlign: "center" }} data-bot-say="404: I looked everywhere">
            <div className="eyebrow" style={{ justifyContent: "center" }}>Error 404</div>
            <h1 className="ph-title" style={{ marginTop: 14 }}>Page not found</h1>
            <p className="ph-desc" style={{ margin: "16px auto 0" }}>
              The page you&apos;re looking for doesn&apos;t exist or has moved.
            </p>
            <div style={{ marginTop: 28 }}>
              <Link className="btn btn-primary" href="/">Back home <Icon name="arrowUpRight" /></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
