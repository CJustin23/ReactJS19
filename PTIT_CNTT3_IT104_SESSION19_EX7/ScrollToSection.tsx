import React, { useRef } from "react";

export default function ScrollToSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      <h3>Cuộn tới nội dung</h3>
      <br />
      <button onClick={handleScroll}>Đi tới phần nội dung</button>
     
      <div
      >
        <p>
          Đây là phần nội dung phía trên, kéo dài để tạo hiệu ứng cuộn trang...
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque
          euismod, nisi eu consectetur consectetur, nisl nisi consectetur nisi,
          eu consectetur nisl nisi euismod nisi.
        </p>
        <p>...</p>
      </div>
     
     
      <div
        ref={sectionRef}
      >
        <b>Đây là phần nội dung mục tiêu</b>
        <p>Bạn đã cuộn tới đây thành công!</p>
      </div>
    </div>
  );
}