'use client';

import {FC, PropsWithChildren, useEffect, useRef} from 'react';
import Image from 'next/image';

type NavbarLinksItemProps = {
  href: string,
  className: string
};

const NavbarLinksItem : FC<PropsWithChildren<NavbarLinksItemProps>> = ({href, className="", children}) => {
  return (
    <li className={className}>
      <a href={href}>
        {children}
      </a>
    </li>
  );
}

const NavbarLinks : FC = () =>{
  const ulRef = useRef<HTMLUListElement>(null);

  const activateNavbarLink = (link: number)=> {
    const items = ulRef.current?.children;
    let i = 0;
    if (items){
      for(let item of items){
        if(i == link){
          item.classList.add("active");
        } else {
          item.classList.remove("active");
        }
        i++;
      }
    }
  };

  const onWindowScroll = () => {
    const contactSection = document.getElementById("contact-section");
    const domainSection = document.getElementById("domain-section");
    const aboutSection = document.getElementById("about-section");
    const activitySection = document.getElementById("activity-section");

    if (!contactSection || !aboutSection || !activitySection) return;

    const scrollY = window.scrollY;

    if (scrollY >= contactSection.offsetTop - 500)
      activateNavbarLink(4);
    else if (scrollY >= domainSection.offsetTop - 500)
      activateNavbarLink(3);
    else if (scrollY >= aboutSection.offsetTop - 300)
      activateNavbarLink(2);
    else if (scrollY >= activitySection.offsetTop - 500)
      activateNavbarLink(1);
    else
      activateNavbarLink(0);
  };

  useEffect(()=>{
    window.addEventListener("scroll", onWindowScroll);
  },[])
  return (
    <ul ref={ulRef}>
      <NavbarLinksItem href="#home" className="active">Home</NavbarLinksItem>
      <NavbarLinksItem href="#activity">Activity</NavbarLinksItem>
      <NavbarLinksItem href="#about">About</NavbarLinksItem>
      <NavbarLinksItem href="#domains">Domains</NavbarLinksItem>
      {/* <NavbarLinksItem href="#social">Social</NavbarLinksItem>
          <NavbarLinksItem href="#alumini">Alumini</NavbarLinksItem> */}
      <NavbarLinksItem href="#contact">Contact</NavbarLinksItem>
    </ul>
  )
}

const Navbar : FC = () => {
  return (
    <div id="home">
      <nav>
        <div className="main">
          <div className="insta">
            <a href="/">
              <Image src="/png/logo-cyan.png"
                     alt="Our Logo"
                     width={150}
                     height={150}
              />
            </a>
          </div>
          <NavbarLinks/>
        </div>
      </nav>
    </div>
  )
}

export default Navbar;
