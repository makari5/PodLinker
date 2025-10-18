import { MessageSquare, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function EmptyState() {
  const suggestions = [
    "ما هو الذكاء الاصطناعي؟",
    "أخبرني قصة ملهمة",
    "ساعدني في حل مشكلة",
    "اشرح لي مفهوم معقد",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center flex-1 px-4 py-12 text-center"
      data-testid="empty-state"
    >
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
        <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-primary/30">
          <MessageSquare className="w-10 h-10 text-primary" />
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-2 bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent" dir="rtl">
        ابدأ محادثة جديدة
      </h2>
      
      <p className="text-muted-foreground mb-8 max-w-md" dir="rtl">
        أنا هنا لمساعدتك في أي شيء تحتاجه. اطرح سؤالاً أو ابدأ حواراً.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl w-full" dir="rtl">
        {suggestions.map((suggestion, index) => (
          <motion.button
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index, duration: 0.3 }}
            className="px-4 py-3 rounded-xl bg-card border border-card-border hover-elevate active-elevate-2 text-sm text-card-foreground text-right transition-all"
            data-testid={`suggestion-${index}`}
          >
            <div className="flex items-center gap-2 justify-end">
              <span>{suggestion}</span>
              <Sparkles className="w-4 h-4 text-primary flex-shrink-0" />
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
