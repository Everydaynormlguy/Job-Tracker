import { motion } from "framer-motion";
import { Card } from "./ui/Card.jsx";

export const StatCard = ({ label, value, hint }) => (
  <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
    <Card>
      <p className="text-sm text-white/55">{label}</p>
      <p className="mt-2 text-3xl font-bold">{value}</p>
      {hint ? <p className="mt-2 text-sm text-white/50">{hint}</p> : null}
    </Card>
  </motion.div>
);
