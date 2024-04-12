import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import "./card.css";
function Card() {
  return (
    <figure className="card">
      <Link href="#">
        <Image
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 30vw, 33vw"
          src="/images/cards/1.avif"
          alt="Great Barrier Reef, Australia"
        />
      </Link>
      <figcaption>
        <main>
          <p className="small">9-day trip</p>
          <h3>
            Great Barrier Reef, <em>Australia</em>
          </h3>
          <p>
            Dive into the vibrant underwater world of the Great Barrier Reef, a
            UNESCO World Heritage Site teeming with marine life.
          </p>
        </main>
        <footer>
          <div>
            <p className="small">From</p>
            <p className="price">€2,500</p>
          </div>
          <MdOutlineKeyboardArrowRight />
        </footer>
      </figcaption>
    </figure>
  );
}

export default Card;
