import React from "react";
import "./AchievementCard.scss";

export default function AchievementCard({ cardInfo, isDark }) {
  return (
    <div className={isDark ? "dark-mode certificate-card" : "certificate-card"}>
      <div className="certificate-image-div">
        <img
          src={cardInfo.image}
          // Issuer logos: the title and issuer are in the text below, so the
          // image is decorative unless a card supplies its own imageAlt.
          alt={cardInfo.imageAlt || ""}
          className="card-image"
        ></img>
      </div>
      <div className="certificate-detail-div">
        <h3 className={isDark ? "dark-mode card-title" : "card-title"}>
          {cardInfo.title}
        </h3>
        <p className={isDark ? "dark-mode card-subtitle" : "card-subtitle"}>
          {cardInfo.description}
        </p>
      </div>
      <div className="certificate-card-footer">
        {cardInfo.footer
          .filter((v) => v.url)
          .map((v) => (
            <a
              key={v.url}
              className={
                isDark ? "dark-mode certificate-tag" : "certificate-tag"
              }
              href={v.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${v.name}: ${cardInfo.title} (opens in a new tab)`}
            >
              {v.name}
            </a>
          ))}
      </div>
    </div>
  );
}
