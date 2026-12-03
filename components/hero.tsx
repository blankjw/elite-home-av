import Link from "next/link"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { EditorialImage } from "@/components/editorial-image"
export function Hero(){return <section className="arrival" aria-labelledby="hero-title">
 <div className="e-shell arrival-heading">
  <div><h1 id="hero-title">Advanced technology.<br/><span>Everyday simplicity.</span></h1></div>
  <div className="arrival-intro"><p>Elite Home AV installs home theater, audio, smart lighting, security cameras, and networks for homes and businesses across Southeast Texas.</p><div className="arrival-actions"><Link className="e-button" href="/contact">Request a quote <ArrowUpRight size={18} aria-hidden="true"/></Link><a className="arrival-call" href="tel:+14097909117">Call (409) 790-9117</a></div></div>
 </div>
 <figure className="arrival-figure"><EditorialImage name="arrival" alt="Contemporary home with warm architectural lighting beneath a blue evening sky" priority sizes="100vw"/><figcaption><a href="#possibilities">Discover what’s possible <ArrowDown size={15}/></a></figcaption></figure>
</section>}
