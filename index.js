document.addEventListener("alpine:init", () => {
  Alpine.store("services_store", {
    services: [
      {
        id: 1,
        img: "./images/service-1.png",
        title: "Calculated Weather",
        desc: "Built Wicket longer admire do barton vanity itself do in it.",
      },
      {
        id: 2,
        img: "./images/service-2.png",
        title: "Best Flights",
        desc: "Engrossed listening. Park gate sell they west hard for the.",
      },
      {
        id: 3,
        img: "./images/service-3.png",
        title: "Local Events",
        desc: "Barton vanity itself do in it. Preferd to men it engrossed listening.",
      },
      {
        id: 4,
        img: "./images/service-4.png",
        title: "Customization",
        desc: "We deliver outsourced aviation services for military customers",
      },
    ],
  });

  Alpine.store("menu_lists", {
    lists: [
      { id: 1, label: "Destinations", href: "#destination" },
      { id: 2, label: "Hotels", href: "#" },
      { id: 3, label: "Flights", href: "#" },
      { id: 4, label: "Bookings", href: "#" },
    ],
  });

  Alpine.store("testimonials", {
    current: 0,
    lists: [
      {
        id: 1,
        img: "./images/user-1.jpeg",
        name: "Mike taylor",
        desc: "“On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”",
        job: "Senior Graph Design",
      },
      {
        id: 2,
        img: "./images/user-2.jpeg",
        name: "Chris Thomas",
        desc: "“On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”",
        job: "CEO of Red Bull",
      },
      {
        id: 3,
        img: "./images/user-3.jpeg",
        name: "Mike taylor",
        desc: "“On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”",
        job: "Founder of ABNB",
      },
      {
        id: 4,
        img: "./images/user-4.jpg",
        name: "Mike taylor",
        desc: "“On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”",
        job: "CEO of TWIT",
      },
    ],

    next() {
      this.current = (this.current + 1) % this.lists.length;
    },
    prev() {
      this.current = (this.current - 1) % this.lists.length;
    },
  });
});
