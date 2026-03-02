export default function Card({ title, description, tags, link }) {
  return (
    <div className="group relative bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-xl p-6 hover:border-purple-400/50 transition-all duration-300 overflow-hidden">
      <div className="absolute inset-0 bg-purple-500/0 group-hover:bg-purple-500/5 transition-colors duration-300" />
      
      <div className="relative z-10">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-400 mb-4 text-sm leading-relaxed">{description}</p>
        
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full border border-purple-500/30"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors text-sm"
          >
            Więcej →
          </a>
        )}
      </div>
    </div>
  );
}
