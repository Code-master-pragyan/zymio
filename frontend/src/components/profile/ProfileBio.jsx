import React from "react";
import { MapPin, Link as LinkIcon } from "lucide-react";
import { cn } from "../../utils/cn";

export function ProfileBio({ bio, location, website, className }) {
  return (
    <div className={cn("flex flex-col gap-3 max-w-2xl text-center sm:text-left", className)}>
      <div>
        <h3 className="text-base font-semibold text-text-primary mb-1">Bio</h3>
        {bio ? (
          <p className="text-text-secondary leading-relaxed whitespace-pre-wrap text-sm">
            {bio}
          </p>
        ) : (
          <p className="text-text-secondary/50 italic text-sm">No bio provided yet.</p>
        )}
      </div>

      {(location || website) && (
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mt-2 text-sm text-text-secondary">
          {location && (
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-primary" />
              <span>{location}</span>
            </div>
          )}
          {website && (
            <div className="flex items-center gap-1.5">
              <LinkIcon className="w-4 h-4 text-primary" />
              <a href={website.startsWith('http') ? website : `https://${website}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors hover:underline">
                {website.replace(/^https?:\/\//, '')}
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
