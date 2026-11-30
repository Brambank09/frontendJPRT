import { useRemoteState } from "../useRemote";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const fmtDate = (iso) => {
  if (!iso) return "TBA";
  const d = new Date(`${String(iso).slice(0, 10)}T00:00:00`);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default function NewsDetail() {
  const { id } = useParams();
  const { data: remoteNews, loading, error } = useRemoteState("news");
  const article = remoteNews.find((n) => String(n.id) === id);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="border-[3px] border-black bg-white p-10 text-center mono-font text-sm uppercase">
          LOADING ARTICLE...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div role="alert" className="border-[3px] border-red-700 bg-red-100 text-red-900 p-8">
          <h1 className="display-font text-2xl">Unable to load article</h1>
          <p className="mt-2 text-sm">{error}</p>
          <Link to="/news" className="brut-btn mt-6 inline-flex">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to news
          </Link>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="border-[3px] border-black bg-white p-10 text-center">
          <h1 className="display-font text-3xl">Article not found</h1>
          <Link to="/news" className="brut-btn mt-6 inline-flex">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to news
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-3 md:px-6 pt-8 pb-14">
      <Link
        to="/news"
        className="inline-flex items-center gap-2 min-h-[44px] mono-font text-[11px] uppercase text-neutral-800 hover:text-black"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to news
      </Link>
      <div className="mt-2 border-[3px] border-black bg-white overflow-hidden">
        {article.image && (
          <img
            src={article.image}
            alt={article.title}
            width={960}
            height={480}
            className="w-full h-[45vh] object-cover border-b-[3px] border-black"
          />
        )}
        <div className="p-6 md:p-10">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="bg-black text-[#ff5b1f] mono-font text-[10px] px-2 py-1 uppercase">
              {article.category}
            </span>
            <span className="mono-font text-[11px] uppercase text-neutral-700">
              {fmtDate(article.date)} • {article.author}
            </span>
          </div>
          <h1 className="display-font text-4xl md:text-6xl leading-[0.9]">
            {article.title}
          </h1>
          {article.excerpt && (
            <p className="mt-6 text-lg text-neutral-800 leading-relaxed font-semibold">
              {article.excerpt}
            </p>
          )}
          <div className="mt-6 border-l-4 border-[#ff5b1f] pl-4 text-neutral-800 leading-relaxed whitespace-pre-line">
            {article.body}
          </div>
        </div>
      </div>
    </div>
  );
}
