import { createSupabaseServerClient } from "../../src/lib/supabase/server";

export default async function FAQs() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("faqs")
    .select("id, question, answer")
    .order("created_at", { ascending: true });
  if (error) console.error("[FAQs page] query error:", error);
  const faqs = data ?? [];

  return (
    <div className="relative w-full min-h-screen px-6 py-20 text-white max-w-6xl mx-auto mt-24 opacity-0 animate-fade-in-up delay-800">
      <div className="absolute w-[500px] h-[500px] blur-[200px] bg-[#8e1616] -z-20 top-0 left-0"></div>
      <div className="absolute bottom-0 right-0 w-[200px] h-[200px] blur-[150px] bg-[#e8c899] -z-20"></div>

      <h2 className="text-4xl font-bold text-white text-center mb-12">
        Frequently Asked Questions
      </h2>

      {faqs.length === 0 ? (
        <p className="text-center text-gray-400">No FAQs yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-8 text-sm text-gray-300">
          {faqs.map((item) => (
            <div
              key={item.id}
              className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm hover:border-white/20 transition duration-300"
            >
              <h3 className="text-lg font-semibold text-white mb-2">
                {item.question}
              </h3>
              <p className="text-gray-300 leading-relaxed">{item.answer}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
