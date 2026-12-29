import { BrandMark } from "@/components/common/BrandMark";
import { useLanguage } from "@/contexts/LanguageContext";

const NotFound = () => {
  const { t } = useLanguage();

  return (
    <main className="grid min-h-[100svh] place-items-center bg-ink px-6 text-center text-white">
      <div>
        <BrandMark className="h-32 w-40" />
        <h1 className="heading mt-8">{t.notFound.title}</h1>
        <a href="/" className="btn btn-gold mt-8">{t.notFound.back}</a>
      </div>
    </main>
  );
};

export default NotFound;
