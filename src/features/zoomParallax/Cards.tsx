import Image from "next/image";
import Link from "next/link";
import React from "react";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
function Cards() {
  return (
    <ul>
      <li>
        <figure>
          <Link href={"/"}>
            <Image
              src={"/images/1.jpeg"}
              alt="great dummy image 1"
              width={100}
              height={50}
            />
          </Link>
          <figcaption>
            <main>
              <p>9-day trip</p>
              <h3>
                Great Barrier Reef, <em>Australia</em>
              </h3>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem
                asperiores nostrum, eum blanditiis explicabo magnam facilis a!
                Neque delectus maxime consequatur eaque, saepe, sit molestiae
                nulla aliquid ipsa itaque obcaecati.
              </p>
            </main>
            <footer>
              <div>
                <p>From</p>
                <p>2,500 ₮</p>
              </div>
              <MdOutlineKeyboardArrowRight />
            </footer>
          </figcaption>
        </figure>
      </li>
    </ul>
  );
}

export default Cards;
