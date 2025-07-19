import React, { PropsWithChildren, useRef } from "react";

export const CardSlider: React.FC<PropsWithChildren<{ title?: string }>> = ({
  children,
  title,
}) => {
  const slider = useRef<HTMLSelectElement>(null);

  function handleScrollWheel(e: React.WheelEvent<HTMLElement>) {
    e.currentTarget.scrollLeft += e.deltaY;
  }
  // function ScrollTo(pixels: number) {
  //   slider.current.scrollTo({
  //     behavior: "smooth",
  //     left: slider.current.scrollLeft + pixels,
  //   });
  // }
  return (
    <div className="card-slider-container">
      {title && <h1 className="slider-title">{title}</h1>}
      <section ref={slider} className="card-slider" onWheel={handleScrollWheel}>
        {children}
      </section>
    </div>
  );
};
