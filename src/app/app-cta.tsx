import Image from "next/image";
import styles from "./app-cta.module.css";

export default function AppCta() {
  return (
    <section
      id="app"
      tabIndex={-1}
      className={styles.cta}
      lang="en"
      aria-labelledby="app-title"
    >
      <div className={styles.copy} data-reveal="group">
        <p className={styles.label}>Fore Coffee App</p>
        <h2 id="app-title">
          One click away coffee!
          <br />
          Fast and easy with <br />
          extra benefits
        </h2>
        <p>
          Enjoy the best coffee experience, promos, and many more!
          <br />
          Order ahead in our app and skip the queue.
          <br />
          Isn’t it easy?
        </p>
        <p className={styles.get}>Get the App</p>
        <div className={styles.stores}>
          <a href="https://play.google.com/store/apps/details?id=coffee.fore2.fore">
            <Image
              src="/assets/images/google-play.png"
              width={270}
              height={80}
              alt="Get it on Google Play"
              unoptimized
            />
          </a>
          <a href="https://apps.apple.com/id/app/fore-coffee-and-donut/id1438745141">
            <Image
              src="/assets/images/app-store.png"
              width={270}
              height={80}
              alt="Download on the App Store"
              unoptimized
            />
          </a>
        </div>
      </div>
      <Image
        className={styles.phones}
        data-reveal="phone"
        src="/CTA.png"
        width={908}
        height={869}
        alt="Fore Coffee app home and pickup screens"
        unoptimized
      />
    </section>
  );
}
