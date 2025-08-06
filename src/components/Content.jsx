import { useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Autoplay, Pagination } from 'swiper/modules';
import infoImg from '../assets/sun-feliza-suites-cau-giay-10.png'
import locateImg from '../assets/vi-tri-sun-feliza-suites-cau-giay.png'
import titleImg from '../assets/gioi-thieu.png'
import poolImg from '../assets/Beboi_1.jpg'
import gymImg from '../assets/Gym.jpg'
import spaImg from '../assets/Spa_2.jpg'
import lobbyImg from '../assets/lobby.jpg'
import hallwayImg from '../assets/hallway.jpg'
import previewProjectImg from '../assets/quy-mo-sun-feliza-suites-cau-giay.png'
const ICON = (
  <span className="inline-block text-yellow-500 mr-2 align-middle">
    {/* You can use an SVG or emoji as icon */}
    <svg width="18" height="18" fill="currentColor" viewBox="0 0 20 20"><circle cx="9" cy="9" r="8" /></svg>
  </span>
);

const Content = ({ scrollTo }) => {
  const content1Ref = useRef(null);
  const content2Ref = useRef(null);

  useEffect(() => {
    if (scrollTo === "content1" && content1Ref.current) {
      content1Ref.current.scrollIntoView({ behavior: "smooth" });
    }
    if (scrollTo === "content2" && content2Ref.current) {
      content2Ref.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [scrollTo]);


  return (
    <div className="w-screen overflow-scroll flex items-center justify-center fixed top-0 left-0 bottom-0 right-0 z-20">
      {/* Overlay background */}
      <div className="fixed inset-0 bg-black/70 z-0"></div>
      <div className="flex flex-col absolute items-center justify-center w-full z-10 top-15">
        
        <div className="flex w-4/5 h-1/2 bg-transparent rounded-t-lg shadow-lg overflow-hidden z-10" ref={content1Ref}>
          <div className="relative w-full flex flex-col items-center justify-center bg-transparent">
            <img
              src={titleImg}
              alt="Sun Feliza Suites"
              className="mx-auto object-contain w-2/3 max-h-60"
            />
          </div>
        </div>

        <div className="flex w-4/5 h-1/2 bg-white rounded-t-lg shadow-lg overflow-hidden z-10">
          {/* Left: Policy */}
          <div className="w-1/2 p-8 flex flex-col justify-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              CHÍNH SÁCH BÁN HÀNG <span className="text-yellow-500">SUN FELIZA SUITES</span>
            </h2>
            <div className="h-1 w-24 bg-yellow-500 mb-4"></div>
            <ul className="space-y-2 text-base">
              <li>
                 Booking căn hộ chỉ <b>50 triệu/căn.</b>
              </li>
              <li>
                 Khách hàng booking sớm được <b>chiết khấu thêm 1%.</b>
              </li>
              <li>
                 Hỗ trợ vay lên tới <b>70%</b>, miễn phí trả nợ trước hạn trong thời gian HTLS &amp; Ân hạn nợ gốc <b>36 tháng</b> đầu tiên.
              </li>
              <li>
                 Khách hàng thanh toán theo tiến độ được chiết khấu thêm lên đến <b>10%.</b>
              </li>
              <li>
                 <b>Miễn phí</b> trả nợ trước hạn trong thời gian <b>HTLS &amp; Ân hạn nợ gốc.</b>
              </li>
              <li>
                 Ưu đãi khách hàng thân thiết đã từng mua sản phẩm của Sun Group: <b>1 – 2%.</b>
              </li>
              <li>
                 <b>Miễn phí dịch vụ 3 năm đầu.</b>
              </li>
            </ul>
          </div>
          {/* Right: Form */}
          <div className="w-1/2 bg-[#600606] flex flex-col justify-center items-center p-8 text-white relative">
            <h3 className="text-xl md:text-2xl font-bold mb-2 text-center">NHẬN BÁO GIÁ</h3>
            <div className="text-2xl md:text-3xl font-bold text-yellow-400 mb-6 text-center">QUỸ CĂN ĐẸP NHẤT</div>
            <form className="w-full max-w-md flex flex-col gap-4">
              <input
                type="text"
                placeholder="Họ tên*"
                className="p-3 rounded bg-white text-black outline-none"
              />
              <input
                type="text"
                placeholder="Số điện thoại*"
                className="p-3 rounded bg-white text-black outline-none"
              />
              <button
                type="submit"
                className="bg-yellow-400 hover:bg-yellow-500 text-[#600606] font-bold py-3 rounded transition"
              >
                ĐĂNG KÝ
              </button>
            </form>
            <div className="text-xs mt-4 text-center">
              <span className="font-bold text-yellow-400">– Thông tin trực tiếp từ CBT. – Phân tích dự án khách quan. – <span className="text-green-400">Bảo mật thông tin</span> cá nhân KH</span>
              <br />
              <span className="text-gray-300">
                *Bằng việc bấm vào nút “Nhận báo giá dự án”; Quý vị đồng ý với Chính Sách Bảo Mật Thông Tin của chúng tôi.
              </span>
            </div>
          </div>
        </div>

        <div className="flex w-4/5 h-1/2 bg-white shadow-lg overflow-hidden z-10">
          {/* Left: Policy */}
          <div className="w-1/2 h-full flex items-stretch justify-center bg-black/5">
            <img
              src={infoImg}
              alt="Sun Feliza Suites"
              className="w-full h-full object-contain"
            />
          </div>
          {/* Right: Form */}
          <div className="w-1/2 h-full flex flex-col justify-center px-8 py-10 bg-white overflow-y-auto">
            <h2 className="text-3xl font-bold text-yellow-500 mb-2">
              THÔNG TIN SUN FELIZA SUITES
            </h2>
            <div className="h-1 w-40 bg-yellow-500 mb-6"></div>
            <div className="text-base text-gray-800 mb-6">
              <span className="font-bold">Sun Feliza Suites Cầu Giấy</span> là một kiệt tác kiến trúc đẳng cấp, tọa lạc tại vị trí đắc địa nhất của Thủ đô còn xót lại, nơi giao thoa giữa hai tuyến đường huyết mạch Phạm Hùng và Xuân Thủy. Với quy mô 292.439m² diện tích cảnh quan và quảng trường, dự án mang đến không gian sống hiện đại và tiện nghi tuyệt vời.
            </div>
            <ul className="space-y-2 text-base text-gray-900 mb-8">
              <li>{ICON}<b>Chủ đầu tư:</b> Tập đoàn Sun Group</li>
              <li>{ICON}<b>Vị trí đắc địa:</b> Ngã tư Xuân Thủy – Cầu Giấy – Phạm Hùng, trung tâm quận Cầu Giấy, Hà Nội</li>
              <li>{ICON}<b>Diện tích xây dựng:</b> 8.043 m²</li>
              <li>{ICON}<b>Mật độ xây dựng:</b> 31.49%</li>
              <li>{ICON}<b>Tổng diện tích sàn XD:</b> 292.439 m²</li>
              <li>{ICON}<b>Quy mô:</b> 04 tòa nhà tháp cao 45 tầng &amp; 01 Tòa văn phòng hạng sang, 3 tầng hầm</li>
              <li>{ICON}<b>Loại hình sản phẩm:</b> 1667 Căn hộ Cao cấp &amp; 6 Tầng Trung tâm thương mại</li>
              <li>{ICON}<b>Sản phẩm:</b> Studio, 1Br, 1Br+1, 2Br, 3Br, 4Br và Penthouse, Duplex</li>
              <li>{ICON}<b>Pháp Lý:</b> Sở Hữu Lâu Dài</li>
              <li>{ICON}<b>Khởi công:</b> Quý I/2025</li>
              <li>{ICON}<b>Dự kiến bàn giao:</b> Quý II/2028</li>
            </ul>
            <button className="bg-yellow-400 hover:bg-yellow-500 text-white font-bold py-3 px-10 rounded-full text-lg transition self-center md:self-start">
              NHẬN THÔNG TIN DỰ ÁN
            </button>
          </div>
        </div>

        <div className="flex w-4/5 h-1/2 bg-white rounded-b-lg shadow-lg overflow-hidden z-10">
          {/* Left: Policy */}
          <div className="w-1/2 flex flex-col  px-8 py-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-2 text-center md:text-left">
              VỊ TRÍ ĐẮC ĐỊA <span className="text-yellow-500">SUN FELIZA SUITES</span>
            </h2>
            <div className="h-1 w-32 bg-yellow-500 mb-6 mx-auto md:mx-0"></div>
            <div className="text-base text-gray-800 mb-6">
              Là một trong những dự án căn hộ hạng sang hiếm hoi còn sót lại thuộc khu vực nội đô thành phố Hà Nội, <b>Sun Feliza Suites Xuân Thủy</b> cũng là dự án duy nhất còn lại có vị trí nằm trên lô đất góc với 3 mặt tiền đường lớn tại ngã tư Xuân Thủy – Phạm Hùng – Hồ Tùng Mậu – Phạm Văn Đồng. Có thể nói, đây là vị trí <b>“trái tim”</b> kết nối cực kỳ nhanh chóng và dễ dàng tới tất cả những khu vực trung tâm kinh tế, văn hóa và hành chính nội đô.
            </div>
            <ul className="space-y-2 text-base text-gray-900">
              <li>{ICON}<b>Phía Bắc:</b> là đường Xuân Thủy, kề cận với dự án Indochina Plaza Hanoi, Đại học Quốc Gia và Đại học Sư Phạm Hà Nội.</li>
              <li>{ICON}<b>Phía Đông:</b> tiếp giáp với khu dân cư hiện hữu ngõ 181 Xuân Thủy, Cầu Giấy, Hà Nội.</li>
              <li>{ICON}<b>Phía Nam:</b> kề cận với phố Trần Quốc Vượng và khu chung cư cao cấp Hà Nội Paragon.</li>
              <li>{ICON}<b>Phía Tây:</b> là đường Phạm Hùng – Vành đai 3, nút giao với trục giao thông Xuân Thủy – Hồ Tùng Mậu.</li>
            </ul>
          </div>
          {/* Right: Form */}
          <div className="w-1/2 h-full flex items-stretch justify-center bg-black/5">
            <img
              src={locateImg}
              alt="Sun Feliza Suites"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <div className="flex w-4/5 h-1/2 bg-transparent rounded-t-lg shadow-lg overflow-hidden z-10" ref={content2Ref}>
          <div className="relative w-full flex flex-col items-center justify-center py-10 bg-transparent">
            <h2 className="text-2xl md:text-3xl font-bold text-white text-center">
              THIẾT KẾ CỦA <span className="text-yellow-500">SUN FELIZA SUITES</span>
            </h2>
            <div className="h-0.5 w-40 bg-yellow-500 mt-4"></div>
          </div>
        </div>

        <div className="flex w-4/5 h-1/2 bg-white rounded-t-lg shadow-lg overflow-hidden z-10">
          {/* Left: Policy */}
          <div className="w-1/2 p-8 flex flex-col">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              QUY MÔ DỰ ÁN <span className="text-yellow-500">SUN FELIZA SUITES</span>
            </h2>
            <div className="h-1 w-24 bg-yellow-500 mb-4"></div>
            <div className="text-base text-gray-800 mb-4">
              <span className="font-bold">Sun Feliza Suites Cầu Giấy</span> là dự án cao cấp, thiết kế hiện đại với phân tầng chức năng rõ ràng, tích hợp đa dạng tiện ích phục vụ cuộc sống tiện nghi, đẳng cấp ngay trung tâm Hà Nội.
            </div>
            <ul className="space-y-2 text-base text-gray-900 mb-8">
              <li>{ICON}<b>Quy mô:</b> 04 tòa nhà tháp cao 45 tầng &amp; 01 Tòa văn phòng hạng sang, 3 tầng hầm.</li>
              <li>{ICON}<b>Loại hình sản phẩm:</b> 1667 Căn hộ Cao cấp, 5 Tầng Trung tâm thương mại.</li>
            </ul>
            <div className="text-base text-gray-800 mb-4">
              Sở hữu vị trí “trung tâm của mọi trung tâm” dự án <span className="font-bold">Sun Feliza Suites</span> tiếp giáp các trục đường huyết mạch, đón đầu dòng dịch chuyển của cư dân và giới chuyên gia.
            </div>
            <div className="text-base text-gray-800 mb-4">
              Dự án kết nối dễ dàng với trung tâm Hà Nội, Sân bay quốc tế Nội Bài, Sân vận động quốc gia Mỹ Đình hay mọi vị trí khác trong thành phố qua tuyến đường vành đai trên cao và các tuyến xuyên tâm hiện đại.
            </div>
          </div>
          {/* Right: Form */}
          <div className="w-1/2 h-full flex items-stretch justify-center bg-black/5">
            <Swiper
                    effect={'fade'}
                    navigation={false}
                    pagination={{
                      clickable: true,
                    }}
                    autoplay={{
                      delay: 2500,
                      disableOnInteraction: false,
                    }}
                    modules={[EffectFade, Autoplay, Pagination]}
                    className="w-full h-full"
                  >
                    <SwiperSlide>
                        <div className="relative w-full h-full">
                            <img className="w-full h-full" src={poolImg} />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="relative w-full h-full">
                            <img className="w-full h-full" src={gymImg} />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="relative w-full h-full">
                            <img className="w-full h-full" src={spaImg} />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="relative w-full h-full">
                            <img className="w-full h-full" src={lobbyImg} />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="relative w-full h-full">
                            <img className="w-full h-full" src={hallwayImg} />
                        </div>
                    </SwiperSlide>
                  </Swiper>
          </div>
        </div>

        <div className="flex w-4/5 h-1/2 bg-white shadow-lg overflow-hidden z-10">
          {/* Left: Policy */}
          <div className="w-1/2 h-full flex items-stretch justify-center bg-black/5">
            <img
              src={previewProjectImg}
              alt="Sun Feliza Suites"
              className="w-full h-full object-contain"
            />
          </div>
          {/* Right: Form */}
          <div className="w-1/2 h-full flex flex-col justify-center px-8 py-10 bg-white overflow-y-auto">
            <h2 className="text-3xl font-bold text-yellow-500 mb-2">
              THÔNG TIN SUN FELIZA SUITES
            </h2>
            <div className="h-1 w-40 bg-yellow-500 mb-6"></div>
            <div className="text-base text-gray-800 mb-6">
              <span className="font-bold">Sun Feliza Suites Cầu Giấy</span> là một kiệt tác kiến trúc đẳng cấp, tọa lạc tại vị trí đắc địa nhất của Thủ đô còn xót lại, nơi giao thoa giữa hai tuyến đường huyết mạch Phạm Hùng và Xuân Thủy. Với quy mô 292.439m² diện tích cảnh quan và quảng trường, dự án mang đến không gian sống hiện đại và tiện nghi tuyệt vời.
            </div>
            <ul className="space-y-2 text-base text-gray-900 mb-8">
              <li>{ICON}<b>Chủ đầu tư:</b> Tập đoàn Sun Group</li>
              <li>{ICON}<b>Vị trí đắc địa:</b> Ngã tư Xuân Thủy – Cầu Giấy – Phạm Hùng, trung tâm quận Cầu Giấy, Hà Nội</li>
              <li>{ICON}<b>Diện tích xây dựng:</b> 8.043 m²</li>
              <li>{ICON}<b>Mật độ xây dựng:</b> 31.49%</li>
              <li>{ICON}<b>Tổng diện tích sàn XD:</b> 292.439 m²</li>
              <li>{ICON}<b>Quy mô:</b> 04 tòa nhà tháp cao 45 tầng &amp; 01 Tòa văn phòng hạng sang, 3 tầng hầm</li>
              <li>{ICON}<b>Loại hình sản phẩm:</b> 1667 Căn hộ Cao cấp &amp; 6 Tầng Trung tâm thương mại</li>
              <li>{ICON}<b>Sản phẩm:</b> Studio, 1Br, 1Br+1, 2Br, 3Br, 4Br và Penthouse, Duplex</li>
              <li>{ICON}<b>Pháp Lý:</b> Sở Hữu Lâu Dài</li>
              <li>{ICON}<b>Khởi công:</b> Quý I/2025</li>
              <li>{ICON}<b>Dự kiến bàn giao:</b> Quý II/2028</li>
            </ul>
            <button className="bg-yellow-400 hover:bg-yellow-500 text-white font-bold py-3 px-10 rounded-full text-lg transition self-center md:self-start">
              NHẬN THÔNG TIN DỰ ÁN
            </button>
          </div>
        </div>


        

        
        

        

        
        


      </div>
      
    </div>
  );
};

export default Content