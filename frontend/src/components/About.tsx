"use client";

import Link from "next/link";
import { useState } from "react";
import { FAQ } from "@/lib/data";

/* The home page's "About us" text (the previous shop's, lightly corrected). Every link is site-relative, so it points
   at whichever address the shop runs on (live domain, preview or localhost); the previous shop's nested category
   paths (/pc-components/graphics-card/asus-graphics-card) are written as this shop's flat ones (/asus-graphics-card). */

export default function About() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="wrap sec about">
      <article className="seo">
        <span className="eyebrow" style={{ color: "var(--red-text, var(--red))" }}>About us</span>
        <div className={expanded ? "" : "clip"} id="clip">
          {/* the home page's one H1 (the previous shop's home had one too) */}
          <h1>Ultra Technology is the Best Computer Retailer Shop in Bangladesh</h1>
          <p>
            Technological products are material objects that have been designed by people and developed through technological practice to
            serve particular functions. We have tech products available to us to enable the management of daily lives and the sharing of
            valuable information with our friends, families, and others. Tech products are inevitable in our everyday lives. This is because life
            without technology is pointless in today&apos;s dynamic world. Ultratech has brought the most comprehensive and most versatile
            collection of tech products considering every customer&apos;s choice. We sell the best electronic goods with extreme features at the
            Best Price in BD.
          </p>

          <h2 className="h3">RTX 3050 Price in BD</h2>
          <p>
            GeForce RTX 3050 is built with the powerful graphics performance of the NVIDIA Ampere architecture. It offers dedicated 2nd gen RT
            Cores and 3rd gen Tensor Cores, new streaming multiprocessors, and high-speed G6 memory to tackle the latest games and delivers great
            1080p gaming performance with modern features, including capable ray tracing chops and DLSS.
          </p>

          <h2>Graphics Card Price in Bangladesh</h2>
          <p>
            We can assure you the best <Link href="/asus-graphics-card">Asus</Link>, <Link href="/gigabyte-graphics-card">Gigabyte</Link>,{" "}
            <Link href="/msi-graphics-card">MSI</Link>, <Link href="/zotac-graphics-card">Zotac</Link>, <Link href="/xfx-graphics-card">XFX</Link> &amp;{" "}
            <Link href="/sapphire-graphics-card">Sapphire</Link> Graphics Card prices in Bangladesh to experience the faster, smoother, and most
            advanced desktop PC gaming. Among these cards, our entire collection was enriched with the latest NVIDIA graphics cards, and now AMD
            graphics cards added a new dimension to it. In the process of upgrading your rig, <strong>NVIDIA GeForce GTX</strong> provides the best
            budget &amp; eSports graphics. If you want to experience elegant video games at extremely high frame rates and resolutions, our
            collection will serve you the best AMD graphics cards. In search of the best Graphics card in Bangladesh to accelerate your video
            editing skills or gaming experience? A laptop or desktop with a powerful <Link href="/sparkle-graphics-card">Graphics card</Link> can
            easily load pages, stream videos &amp; render your editing skills with its superior speed. Our latest collection{" "}
            <Link href="/geforce-rtx-50-series">GeForce RTX 50 series price in Bangladesh</Link> offers the latest NVIDIA graphics cards with
            cutting-edge performance, suitable for gaming and creative workloads.{" "}
            <Link href="/geforce-rtx-30-series">GeForce RTX 30 series price in Bangladesh</Link> remains popular for high-quality gaming at
            slightly lower costs. <Link href="/radeon-rx-7000-series">Radeon RX 7000 series price in Bangladesh</Link> provides AMD&apos;s newest
            GPUs with strong performance and efficiency. Meanwhile,{" "}
            <Link href="/amd-radeon-rx-9000-series">AMD Radeon RX 9000 series price in Bangladesh</Link> targets enthusiasts seeking extreme
            performance for 4K gaming and professional applications.
          </p>

          <h2 className="h3">Buy Intel Processor at formal Price</h2>
          <p>
            In considering the best processor price, Ultratech is always reliable. We have core i3, i5, i7 latest i9 with 8th, 9th, 10th, 11th gen
            up to the latest 12th gen processors are available for purchase. Intel has many series of processors like the Core, Pentium, or the
            Celeron. You can capture the highest CPU speed by installing the latest 12th gen processor that contains the highest possible
            performance. <Link href="/intel-processor">Intel</Link> has other processors suitable for low to high budget ranges. For Gaming and
            Content creations Intel has hi-end HEDT CPUs. For the lower budget range, they have CPUs like Celeron, Atom, and Pentium. Intel CPUs
            support the latest DDR3, DDR4 hi-speed RAMs. The latest 12th Generation processors support DDR5 RAM. Intel&apos;s CPU has integrated
            Wi-Fi 802.11ax and Hi-speed USB and Thunderbolt ports.
          </p>

          <h2 className="h3">AMD Ryzen Processor Price in Bangladesh</h2>
          <p>
            Ultratech offers <Link href="/amd-processor">Ryzen processor</Link> at the best price in BD. Ryzen processors always have been a
            special preference among gamers to configure a gaming rig with a medium-range AMD board or exclusive Threadripper motherboard. In all
            the cases of making a gaming PC, Ultra Technology provides the best CPU processor deals with ideal expert suggestions. Among the types
            of AMD processors this segment has Ryzen 3 3200G 2200G, 1200; Ryzen 5 3400G, 3500, 3500X, 3600, 3600X 2400G, 2600, 2600X; Ryzen 7
            3800X, 3700X, 3800X; Ryzen 9 3900X 3950X and gigantic Ryzen Threadripper 1900X, 1920X, 2970WX. For providing a higher level of gaming
            performance these processors are highly recommended.
          </p>

          <h2>Motherboard price in BD</h2>
          <p>
            Motherboards are the backbone of any PC, providing essential connectivity and support for CPUs, RAM, storage devices, and
            peripherals. Modern motherboards come with features like DDR4/DDR5 memory support, PCIe 4.0 or 5.0 slots, built-in Wi-Fi, USB 3.2
            ports, M.2 slots for NVMe SSDs, and advanced VRM designs for stable power delivery. Gaming motherboards may include RGB lighting,
            high-quality audio, and robust cooling solutions. These features make motherboards suitable for gaming, content creation, office
            work, and everyday computing. Popular brands available in Bangladesh include <Link href="/amd-motherboard">AMD Motherboard</Link>,{" "}
            <Link href="/intel-motherboard">Intel Motherboard</Link>, covering Intel and AMD platforms.{" "}
            <Link href="/motherboard">Motherboards price in BD</Link> varies depending on the brand, chipset, form factor, and additional features,
            with budget-friendly options starting at around BDT 2,000. At our store, we have a wide collection of motherboards to suit every{" "}
            <Link href="/pc-builder">PC build</Link>. <Link href="/b450-motherboard">B450 motherboard price in BD</Link>,{" "}
            <Link href="/b550-motherboard">B550 motherboard price in BD</Link>, and <Link href="/b520-motherboard">B520 motherboard price in BD</Link>{" "}
            cater to budget and mid-range Intel/AMD setups. For newer builds, we offer <Link href="/a620-motherboard">A620 motherboard price in BD</Link>,{" "}
            <Link href="/b650-motherboard">B650 motherboard price in BD</Link>, and <Link href="/b760-motherboard">B760 motherboard price in BD</Link>{" "}
            with modern features. High-end options include <Link href="/b840-motherboard">B840 motherboard price in BD</Link>,{" "}
            <Link href="/b850-motherboard">B850 motherboard price in BD</Link>, and <Link href="/x870-motherboard">X870 motherboard price in BD</Link>,
            perfect for gamers and professional users seeking performance and reliability.
          </p>

          <h2 className="h3">Best Gigabyte Motherboard in Bangladesh</h2>
          <p>
            Giga-Byte Technology Co., Ltd. or GIGABYTE is a Taiwanese manufacturer and distributor of computer components such as Intel and AMD
            motherboard, graphics cards, etc. If you dive into the variety of <Link href="/motherboard?brand=Gigabyte">Gigabyte motherboards</Link>,
            you will find Intel and AMD-based ATX, ITX, miniITX, and the latest 8th Gen Motherboards that support 8th gen processors. Gaming boards
            are designed for 9th and 8th Gen Intel Core Processors with the compatibility of dual-channel non-ECC unbuffered DDR4 memory. The new
            hybrid adaptability with quality audio capacitors and an audio noise guard ensures a smooth gaming experience. This anti-sulfur
            resistors design with an RGB fusion base consisting of a dual ultra-fast M.2 and an Intel Optane Memory facility.
          </p>

          <h2 className="h3">Computer Ram Price in Bangladesh</h2>
          <p>
            Adding Computer Desktop <Link href="/ram">Ram</Link> to your PC is an easy way to improve efficiency and performance. It is one of the
            most important components in determining your system&apos;s performance. It stores the information your computer is actively using so
            that it can be accessed quickly. People now get to choose from various models and get to enjoy the features of the premium category at
            affordable prices. We have RAMs of different sizes like 2GB, 4GB, 8GB, 16GB, and 32GB. We have made an extensive collection of
            top-budget Desktop Ram from various brands such as <Link href="/adata-ram">ADATA</Link>, <Link href="/apacer-ram">Apacer</Link>,{" "}
            <Link href="/corsair-ram">Corsair</Link>, <Link href="/gskill-ram">G.SKILL</Link>, <Link href="/geil-ram">Geil</Link>,{" "}
            <Link href="/gigabyte-ram">Gigabyte</Link>, etc. Check out the latest price in Bangladesh with <Link href="/">Ultratech</Link>. We stock
            the most exclusive and latest RAM in Bangladesh at the lowest price compared to the local market.
          </p>

          <h2>Monitor Price in BD</h2>
          <p>
            A <Link href="/monitor">Monitor</Link> is an electronic output device that is also known as a video display terminal (VDT) or a video
            display unit (VDU). Searching through the computer monitor section you will find most favorites LED, LCD, Full HD, and IPS, FreeSync
            monitors and also the exclusively designed curved, gaming, touch &amp; 3D, ultra-wide, 4K gaming monitors in different sizes such as
            18.5″, 21.5″, 23.5″, 27″ 32″ &amp; 43″, etc. <Link href="/hp-monitor">HP</Link> Elite, Dell P Series, Asus Business Series, etc. are
            specially made for office work. These monitors have multiple options of connectivity including HDMI, VGA &amp; DisplayPort. If you are
            a gamer you need a monitor that is different from an ordinary one. AMD FreeSync and Nvidia G-Sync technology make a monitor more
            lucrative for a gamer. These features bring more clarity to the picture and smoothness in video graphics. Some gamers like to play
            games on curved monitors. Get your desired one from Ultratech with the best Monitor Price in BD. We have various collections of
            Monitor for different users from multiple Brands like <Link href="/asus-monitor">Asus</Link>, <Link href="/dahua-monitor">Dahua</Link>,{" "}
            <Link href="/xiaomi-monitor">Xiaomi</Link>, <Link href="/acer-monitor">Acer</Link>, <Link href="/benq-monitor">Benq</Link>,{" "}
            <Link href="/thinkvision-monitor">ThinkVision</Link>, <Link href="/dell-monitor">Dell</Link>, <Link href="/samsung-monitor">Samsung</Link>,{" "}
            <Link href="/gigabyte-monitor">Gigabyte</Link>, <Link href="/hp-monitor">Hp</Link>, <Link href="/lenovo-monitor">Lenovo</Link>,{" "}
            <Link href="/lg-monitor">LG</Link>, <Link href="/msi-monitor">MSI</Link>, <Link href="/philips-monitor">Philips</Link>,{" "}
            <Link href="/viewsonic-monitor">ViewSonic</Link>, etc. Unbeatable Price with top-rated customer service.
          </p>

          <h2>SSD price in BD</h2>
          <p>
            Upgrade your system with the latest <Link href="/ssd">SSD price in BD</Link> and enjoy faster performance, quick boot time, and smooth
            multitasking. In Bangladesh, SSD prices depend on capacity, speed, and brand, with options available for every budget. Popular brands
            like Samsung, Western Digital, Kingston, Corsair, and PNY offer reliable and high-performance SSDs for both personal and professional
            use. From affordable SATA SSDs to high-speed NVMe drives, users can easily find the perfect storage solution. Choosing the right SSD
            ensures better system responsiveness, faster data transfer, and an overall improved computing experience for daily tasks, gaming, and
            content creation.
          </p>

          <h2>Best Power Supply in BD</h2>
          <p>
            Ultratech is one of the best <Link href="/power-supply">Power supply</Link> seller companies in Bangladesh. We offer the best PC power
            supplies at the best price in BD for your desired desktop. At the present time, the power supplies for PC manufactured for ATX consider
            the size and voltage tolerances. An ATX PSU usually provides 5 Volt standby for certain components by getting a signal from the
            motherboard to turn on and off. It also passes the signal to the motherboard for safe power and booting up. To ensure the proper
            function of all the components of a PC, a branded PSU is highly recommended by the experts. We provide different types of brand power
            supplies like AIGO, Antec, ASUS, Cooler Master, Corsair, etc.
          </p>

          <h2>Keyboard Price in BD</h2>
          <p>
            Ultra Technology offers the most competitive <Link href="/keyboard">keyboard price in bd</Link> for gamers, students, and professionals.
            Our collection features a massive range of keyboards, from budget-friendly membrane models for daily office tasks to high-end
            mechanical versions for intense gaming. We stock world-renowned brands like A4Tech, Logitech, HP, and Razer to ensure peak durability
            and performance. Whether you need a sleek wireless keyboard for portability or a customizable RGB-backlit one for your setup, Ultra
            Technology provides genuine products with official warranties. Our prices are updated regularly to ensure you get the best value in the
            Bangladesh market. Explore our diverse catalog today to find the perfect match for your PC. For the most affordable and reliable
            keyboard price in bd, Ultra Technology is your ultimate destination.
          </p>

          <h2>Ultra Technology – Leading PC Builder in Bangladesh</h2>
          <p>
            Ultra Technology is a trusted name for custom PC builds in Bangladesh, offering high-performance solutions for gamers, content
            creators, and professionals. They specialize in designing PCs tailored to user requirements, combining the latest Intel and AMD
            processors, NVIDIA and AMD graphics cards, high-speed RAM, and reliable storage solutions. Each build is optimized for performance,
            cooling, and efficiency, ensuring smooth operation for gaming, video editing, 3D rendering, and everyday computing.
          </p>
          <p>
            Our shop emphasizes quality components, proper cable management, and advanced cooling systems to maintain long-term stability. Their
            PCs also include features like RGB lighting, modular power supplies, high-speed SSDs, and multiple connectivity options for
            peripherals. By customizing every build according to the user&apos;s needs, we ensure an optimized and future-ready system. With
            dedicated customer support and professional assembly services, we are a preferred <Link href="/pc-builder">PC builder Bangladesh</Link>,
            delivering reliable, high-performance, and value-for-money systems for a wide range of users. Get the best{" "}
            <Link href="/tenda-f3-300mbps-router">Tenda F3 price in BD</Link> at Ultra Technology. We sell 100% genuine Tenda F3 300Mbps routers
            with official warranty. Enjoy fast, reliable home networking.
          </p>
        </div>
        <button className="btn btn-line" style={{ marginTop: "var(--s4)" }} onClick={() => setExpanded((e) => !e)}>
          {expanded ? "Show less" : "Read more"}
        </button>
      </article>
      <div className="faq">
        <div className="head" style={{ marginBottom: "var(--s5)" }}><div><span className="eyebrow">Help</span><h2>Frequently Asked Questions</h2></div></div>
        <div id="faq">
          {FAQ.map((q, i) => (
            <details key={i} open={i === 0}><summary>{q[0]}</summary><p>{q[1]}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}
