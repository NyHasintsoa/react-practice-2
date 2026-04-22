interface Author {
  name: string;
  avatar: string;
  initials?: string;
}

interface AuthorInfoProps {
  author: Author;
  date: string;
  readTime: string;
}

const AuthorInfo: React.FC<AuthorInfoProps> = ({ author, date, readTime }) => {
  return (
    <div className="flex items-center relative mt-4">
      {/* Avatar */}
      <div className="avatar mr-3">
        <div className="w-10 h-10 rounded-full bg-base-300 flex items-center justify-center">
          {author.avatar ? (
            <img 
              className="rounded-full" 
              src={author.avatar} 
              alt={author.name}
            />
          ) : (
            <span className="text-sm font-bold text-error">
              {author.initials}
            </span>
          )}
        </div>
      </div>
      
      {/* Author Details */}
      <div className="flex-1">
        <h5 className="font-semibold text-base-content mb-1">
          <a 
            href="#" 
            className="link link-hover no-underline hover:text-primary transition-colors"
          >
            {author.name}
          </a>
        </h5>
        <div className="flex items-center text-sm text-base-content/60 space-x-4">
          <span>{date}</span>
          <span className="flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {readTime}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AuthorInfo;