// src/components/ImageSlider.js

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { SLIDER_IMAGES } from "../data/products";

const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  //useState Hook을 이용하여
  // 이미지 슬라이드의 상태를 결정하는 초기값을 정수타입 0으로 지정하기위해 currentIndex
  //를 사용하고 currentIndex  의 값을 변경하기위해  setCurrentIndex 함수를 사용함

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % SLIDER_IMAGES.length);
    }, 8000); // 8초마다 setInterval 메서드의 첫번째 인자(arrow function)가 호출된다
    // 	위에서  useState로 선언한 변수 (currentIndex) 변수의 값을 currentIndex 값을 1증가시키는데
    // 배열의 이미지의 크기가 넘어서면 다시 첫번째 이미지를 currentIndex로 지정하여
    //첫번째 이미지가 표시됨
    // 컴포넌트가 언마운트될 때 타이머 종료
    return () => clearInterval(timer);
  }, []);
  //위에 만들어둔 usestate에서 currentIndex 의 값을  변화시키기 위한
  //setCurrentIndex 함수를 이용하기 위해   useEffect Hook을 사용하여
  // 두번째 인자인 빈 배열이므로 arrow function 이 한번 rendering 된다
  // 그 렌더링 하는 arrow function의 내의 setInterval로 8초마다 이미지를 슬라이드 하고 싶다

  return (
    // relative: 자식 absolute 요소의 기준점, h-96: 높이 지정, overflow-hidden: 벗어나는 이미지 숨김
    <div className="relative w-full h-[500px] overflow-hidden">
      {SLIDER_IMAGES.map((image, idx) => (
        //슬라이더 이미지를위한  배열이 product  파일 에 지정되어 있고
        //map을 활용하여 배열에 저장된 각각의 객체는 map의  arrow function 첫번째
        //인자(image) 로 각각의 객체  정보가 전달되고 두번째 인자로 배열의 index(idx) 가 전달된다
        //첫번째 인자(image)  내에는  id 와 src 정보를 활용하여  img 태그에
        //적용하여 src 속성에 "url 정보를 저장하고 " 이미지를 click이  이미지에 대응하는
        //제품 id를  detail page로 이동시 전달함
        <Link to={`/product/${image.productId}`} key={image.id}>
          {/* 미리 root.js 에 만들어둔 경로를 따라 Link 버튼을 통해 슬라이더 이미지를 누르면 경로로 이동하게끔 추가한 코드 */}
          <img
            src={image.src}
            alt={image.alt}
            // absolute: 이미지를 겹치게 함, transition: 부드러운 효과, opacity: 투명도
            className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
              idx === currentIndex ? "opacity-100" : "opacity-0"
              //삼항 연산자를 통해 정수형 파라미터 idx의 값과
              //  setCurrentIndex을 이용하여 변경되고 있는 currentIndex의 값이 일치하면
              //			 opacity-100(투명도 100)  일치하지 않으면 opacity-0 (투명도 0)으로 설정하여
              //효과 제공
            }`}
          />
        </Link>
      ))}
    </div>
  );
};

export default ImageSlider;
