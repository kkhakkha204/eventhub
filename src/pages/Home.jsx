import Prism from "../components/ogl/Prism.jsx";


export default function HeroSection() {
    return (
        <section className="bg-white min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Prism Background */}
            <div className="absolute inset-0 w-full h-full">
                <Prism
                    animationType="rotate"
                    timeScale={0.3}
                    height={3.2}
                    baseWidth={5.5}
                    scale={3.6}
                    hueShift={0}
                    colorFrequency={0.6}
                    noise={0.1}
                    glow={0.6}
                />
            </div>

            {/* Content */}
            <div className="w-full max-w-[1440px] flex flex-col items-center justify-center text-center relative z-10">
                {/* Badge */}
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm mb-8">
          <span className="text-sm font-medium text-white/90">
            Giới thiệu EventHub
          </span>
                </div>

                {/* Title */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 max-w-4xl leading-tight">
                    Kết nối sự kiện,
                    <br />
                    Tạo trải nghiệm khó quên
                </h1>

                {/* Description */}
                <p className="text-base sm:text-lg md:text-xl text-white/70 mb-12 max-w-2xl leading-relaxed">
                    Nền tảng quản lý và tổ chức sự kiện toàn diện,
                    giúp bạn dễ dàng tạo ra những trải nghiệm đáng nhớ
                    cho khách hàng và đối tác.
                </p>

                {/* CTA Button */}
                <button className="px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-white/90 transition-colors duration-200">
                    Khám phá ngay
                </button>
            </div>
        </section>
    );
}