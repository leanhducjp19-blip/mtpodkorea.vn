import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { BrandLogo } from '../components/ui/BrandLogo';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { BRAND_META, BRAND_SWATCHES, CORE_VALUES, ROADMAP_STEPS } from '../data/brand';

export function AboutPage() {
  useDocumentTitle(
    'Giới thiệu — MT POD KOREA',
    'Câu chuyện thương hiệu, giá trị cốt lõi, định hướng phát triển và hệ thống nhận diện Dark Luxury của MT POD KOREA.'
  );

  return (
    <div className="bg-obsidian pt-28 pb-20 sm:pt-36">
      {/* Header */}
      <section className="editorial-container pb-20">
        <Reveal className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-silver">
            <span className="tabular-nums text-white/45">ABOUT</span>
            <span className="h-px w-6 bg-white/20" />
            <span>Câu chuyện thương hiệu</span>
          </div>
          <h1 className="text-4xl font-light leading-[1.08] tracking-[-0.035em] text-white sm:text-5xl lg:text-[62px]">
            Tối giản là điểm khởi đầu, không phải đích đến.
          </h1>
          <p className="mt-7 text-[16px] leading-relaxed text-silver sm:text-lg">
            {BRAND_META.name} được hình thành như một phòng nghiên cứu thẩm mỹ công nghiệp giả định,
            nơi mọi nguyên mẫu, bản vẽ kỹ thuật và chất liệu kim loại được lưu giữ với sự nghiêm
            túc của một triển lãm nghệ thuật đương đại.
          </p>
        </Reveal>

        <Reveal delay={0.12} className="mt-14">
          <div className="overflow-hidden rounded-sm border border-white/10 bg-charcoal">
            <div className="aspect-[16/9] w-full overflow-hidden">
              <img
                src="./images/brand-studio.jpg"
                alt="Không gian studio MT POD KOREA"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="grid gap-4 border-t border-white/10 px-6 py-4 text-[11px] uppercase tracking-[0.18em] text-silver sm:grid-cols-3">
              <div>
                <span className="text-silver/60">Năm khởi lập: </span>
                <span className="tabular-nums text-white">{BRAND_META.founded}</span>
              </div>
              <div>
                <span className="text-silver/60">Không gian: </span>
                <span className="text-white">{BRAND_META.location}</span>
              </div>
              <div className="sm:text-right">
                <span className="text-silver/60">Tính chất: </span>
                <span className="text-white">Trưng bày phi thương mại</span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Brand Story */}
      <section className="border-t border-white/[0.08] bg-surface py-24">
        <div className="editorial-container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              index="01"
              eyebrow="Khởi nguồn"
              title="Tại sao chúng tôi chọn sự tĩnh lặng?"
            />
          </div>
          <div className="space-y-5 text-[15px] leading-relaxed text-silver lg:col-span-7">
            <Reveal>
              <p>
                Giữa thị trường ngập tràn hiệu ứng thị giác dày đặc, MT POD KOREA đặt ra một câu hỏi
                đơn giản: điều gì sẽ xảy ra nếu ta lột bỏ hoàn toàn mọi chi tiết thừa thãi và chỉ
                giữ lại hình khối nguyên bản, bề mặt kim loại trung thực và một nguồn sáng duy nhất?
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p>
                Câu trả lời chính là ngôn ngữ <span className="text-white">Dark Luxury</span> — sự
                sang trọng đến từ tiết chế, khoảng thở rộng lớn và độ hoàn thiện cơ khí có thể cảm
                nhận rõ qua từng pixel lẫn từng milimet thực tế.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <p>
                Mọi hồ sơ trên website này phục vụ duy nhất mục đích tham khảo sáng tạo, đối chiếu
                tỷ lệ và lan tỏa tư duy thiết kế hiện đại. Chúng tôi không thực hiện bất kỳ giao
                dịch thương mại nào.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-t border-white/[0.08] py-24">
        <div className="editorial-container">
          <SectionHeading
            index="02"
            eyebrow="Triết lý vận hành"
            title="Giá trị cốt lõi"
            description="Bốn nguyên tắc xuyên suốt mọi quyết định về hình khối, vật liệu và trải nghiệm số."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {CORE_VALUES.map((val, idx) => (
              <Reveal key={val.number} delay={idx * 0.08}>
                <div className="flex h-full flex-col rounded-sm border border-white/[0.08] bg-charcoal/50 p-8 transition-colors hover:border-white/20 hover:bg-charcoal">
                  <span className="tabular-nums text-[11px] font-medium uppercase tracking-[0.22em] text-silver/60">
                    VALUE // {val.number}
                  </span>
                  <h3 className="mt-5 text-2xl font-light text-white">{val.title}</h3>
                  <p className="mt-4 text-[14.5px] leading-relaxed text-silver">
                    {val.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Identity System */}
      <section className="border-t border-white/[0.08] bg-surface py-24">
        <div className="editorial-container">
          <SectionHeading
            index="03"
            eyebrow="Nhận diện thương hiệu"
            title="Hệ thống thị giác đơn sắc"
            description="Bảng màu tối giản bốn sắc độ kết hợp phông chữ Manrope và biểu trưng chữ V cách điệu từ khối kiến trúc vát cạnh."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="flex h-full min-h-[260px] flex-col items-center justify-center rounded-sm border border-white/10 bg-obsidian p-10 text-center">
                <BrandLogo className="scale-125" />
                <p className="mt-10 max-w-xs text-[12px] leading-relaxed text-silver">
                  Biểu trưng lấy cảm hứng từ đường vát chamfer 45° của nhôm CNC nguyên khối, giữ tỷ
                  lệ nhận diện rõ nét trên cả màn hình siêu nhỏ lẫn khổ triển lãm lớn.
                </p>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {BRAND_SWATCHES.map((swatch, idx) => (
                <Reveal
                  key={swatch.hex}
                  delay={idx * 0.06}
                  className={idx === BRAND_SWATCHES.length - 1 ? 'sm:col-span-2' : ''}
                >
                  <div className="flex h-full flex-col justify-between overflow-hidden rounded-sm border border-[#222222] bg-obsidian">
                    <div
                      className="h-24 w-full border-b border-[#222222]"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <div className="flex items-center justify-between p-4">
                      <div>
                        <p className="text-sm font-medium text-white">{swatch.name}</p>
                        <p className="mt-0.5 text-[12px] text-silver">{swatch.role}</p>
                      </div>
                      <span className="tabular-nums rounded-[2px] border border-[#222222] px-2 py-1 text-[11px] text-white/90">
                        {swatch.hex}
                      </span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="border-t border-white/[0.08] py-24">
        <div className="editorial-container">
          <SectionHeading
            index="04"
            eyebrow="Định hướng phát triển"
            title="Lộ trình sáng tạo & lưu trữ"
            description="Hành trình mở rộng kho tư liệu công nghiệp và nâng chuẩn trải nghiệm trưng bày số qua từng năm."
          />

          <div className="mt-14 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {ROADMAP_STEPS.map((step, idx) => (
              <Reveal key={step.period} delay={idx * 0.07}>
                <div className="grid gap-4 py-8 md:grid-cols-12 md:items-start">
                  <div className="md:col-span-3">
                    <span className="tabular-nums text-[11px] font-semibold uppercase tracking-[0.22em] text-silver">
                      {step.period}
                    </span>
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="text-xl font-normal text-white">{step.title}</h3>
                  </div>
                  <div className="md:col-span-5">
                    <p className="text-[14px] leading-relaxed text-silver">{step.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 flex flex-wrap items-center justify-between gap-6">
            <p className="text-sm text-silver">
              Khám phá trực tiếp các nguyên mẫu và hồ sơ kỹ thuật trong kho lưu trữ.
            </p>
            <Link
              to="/thu-vien"
              className="group inline-flex items-center gap-3 rounded-sm bg-white px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-obsidian transition-colors hover:bg-silver"
            >
              <span>Mở thư viện tư liệu</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
