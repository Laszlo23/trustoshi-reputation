"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

const defaultQuotes = [
  "The internet forgot how to trust.",
  "Truth became engagement.",
  "Reputation became followers.",
  "Trustoshi restores proof.",
];

export function NarrativeCard({
  quote,
  className,
  index = 0,
}: {
  quote?: string;
  className?: string;
  /** Stable index for default quote rotation (avoids hydration mismatch). */
  index?: number;
}) {
  const text = quote ?? defaultQuotes[index % defaultQuotes.length];
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={className}
    >
      <Card>
        <CardContent>
          <p className="text-sm italic leading-relaxed text-gray-400">&ldquo;{text}&rdquo;</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export { defaultQuotes as narrativeQuotes };
