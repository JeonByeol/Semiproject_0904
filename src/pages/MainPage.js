// src/pages/MainPage.js

import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../layouts/Header";
import Footer from "../layouts/Footer";
import ProductCard from "../components/ProductCard";
import { ALL_PRODUCTS } from "../data/products";
import ImageSlider from "../components/ImageSlider";

const MainPage = () => {
  const navigate = useNavigate();
  //useNavigate hook을 이용하여 클릭시 지정한 값으로 이동할 수 있는 navigate 컴퍼넌트 생성

  const bestTopItem = ALL_PRODUCTS.slice(0, 8);
  const StyleBook = ALL_PRODUCTS.slice(32, 44);
  const StyleCody = ALL_PRODUCTS.slice(80, 88);
  //홈페이지에서 사용하기 위한 정보를 담은 배열이 products파일에 지정이 되어있고
  //slice를 활용하여 배열에서 지정한 순서에 존재하는 데이터를
  //각 bestTopItem/StyleBook/StyleCody 컴포넌트에 저장시킴

  // 상품 카드를 클릭했을 때 상세 페이지로 이동하는 함수입니다.
  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  const authUser = useMemo(() => {
    try {
      return JSON.parse(sessionStorage.getItem("user") || "null");
      // sessionStorage에 "user"라는 키가 있으면 JSON.parse() 해서 객체 반환
      // 없으면 "null"을 파싱하여 null 반환
    } catch {
      return null; // JSON 파싱 실패 시 안전하게 null 반환
    }
  }, []);

  //useMemo hook을 이용하여 로그인을 시도할시 유저에 대한 정보가 저장되어 있으면 그 데이터를 가지고와서
  //로그인을 시키고
  return (
    <div className="bg-white">
      <Header />

      <main>
        <section className="container mx-auto py-8">
          <ImageSlider />
        </section>
        {/* === 1. 메인 배너 섹션 === */}
        <section className="text-center bg-gray-100 py-12">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold mb-4">BEST 상의 모음</h2>
            <p className="text-gray-600 mb-8">
              지금 가장 인기 있는 트렌디한 반팔티를 만나보세요
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {bestTopItem.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onProductClick={handleProductClick}
                />
              ))}
            </div>
          </div>
        </section>

        {/* === 2. BEST ITEMS 상품 그리드 섹션 === */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <h2 className="text-2xl font-bold text-center mb-2">사장님 PICK</h2>
            <p className="text-center text-gray-500 mb-10">
              코디를 모르는 사람도 무난하게 매칭 가능한 이쁜 바지들
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {StyleBook.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onProductClick={handleProductClick}
                />
              ))}
            </div>
          </div>
        </section>
        {/* === 3. 아우터 배너 섹션 === */}
        <section className="text-center bg-gray-100 py-12">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold mb-4">함께 코디시 Style Up</h2>
            <p className="text-gray-600 mb-8">
              심심한 스타일에 변화를 줄 만능 아이템~
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {StyleCody.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onProductClick={handleProductClick}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default MainPage;
