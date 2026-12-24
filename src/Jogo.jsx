import { motion } from 'motion/react';

export default function Jogo() {
  return (
    <section className="jogo" id="jogo">
      <motion.div className="jogo-titulo" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <h2>Agora jogue a minha carreira</h2>
        <p>Dirija pela cidade da TI. São 28 cargos, do help desk ao CTO.</p>
      </motion.div>
      <iframe src={`${import.meta.env.BASE_URL}jogo.html`} title="Jogo Cidade da TI" loading="lazy" />
    </section>
  );
}
