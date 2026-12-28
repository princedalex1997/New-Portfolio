
import  { useRef } from "react"
import Cards from "./UI/Cards"
import { useScroll } from "framer-motion"
import DecryptedText from "./UI/DecryptedText"
import { motion } from "framer-motion"
import CanvasCursor from "./hooks/CanvasCursor"
import { projects } from "../lib/experience"

const Flexiapps = () => {



  const container = useRef(null)
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end end"]
  })
  return (
    <main
      ref={container}
      className="relative "
    >
      <CanvasCursor />
      <div className="text-center py-10">
        <div className="inline-block px-3 py-1 mb-4  rounded-full ">
          <span className="text-[10px] font-bold  font-['Krona_One',sans-serif] tracking-[0.2em] text-slate-400 uppercase">
         My   Experience
          </span>
        </div>
        <motion.h2
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-3xl md:text-2xl font-bold tracking-tight font-['Krona_One',sans-serif] text-slate-100 italic">
          <DecryptedText text=" Flexiapps Solution Private Limited (3+years)" />
        </motion.h2>
      </div>
      {
        projects.map((item, i) => {
          const targetScale = 1 - ((projects.length - i) * 0.05)
          return <Cards key={item.title} i={i} {...item} progress={scrollYProgress} range={[i * 0.25, 1]} targetScale={targetScale} />
        })
      }
    </main>
  )
}

export default Flexiapps
