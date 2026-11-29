import React from "react";
import { useRemote } from "../useRemote";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";


const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export default function NewsDetail() {
  const { id } = useParams();
  const remoteNews = useRemote("news");
  const article = remoteNews.find((n) => String(n.id) === id);

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="border-[3px] border-black bg-white p-10 text-center">
          <h2 className="display-font text-3xl">Article not found</h2>
          <Link to="/news" className="brut-btn mt-6 inline-flex">
            <ArrowLeft className="w-4 h-4" /> Back to news
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-3 md:px-6 pt-8 pb-14">
      <Link
        to="/news"
        className="inline-flex items-center gap-2 mono-font text-[11px] uppercase text-neutral-700 hover:text-[#ff5b1f]"
      >
        <ArrowLeft className="w-4 h-4" /> Back to news
      </Link>
      <div className="mt-4 border-[3px] border-black bg-white overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-[45vh] object-cover border-b-[3px] border-black"
        />
        <div className="p-6 md:p-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-black text-[#ff5b1f] mono-font text-[10px] px-2 py-1 uppercase">
              {article.category}
            </span>
            <span className="mono-font text-[11px] uppercase text-neutral-600">
              {fmtDate(article.date)} • {article.author}
            </span>
          </div>
          <h1 className="display-font text-4xl md:text-6xl leading-[0.9]">
            {article.title}
          </h1>
          <p className="mt-6 text-lg text-neutral-800 leading-relaxed font-semibold">
            {article.excerpt}
          </p>
          <div className="mt-6 border-l-4 border-[#ff5b1f] pl-4 text-neutral-800 leading-relaxed">
            {article.body}
          </div>
        </div>
      </div>
    </div>
  );
}