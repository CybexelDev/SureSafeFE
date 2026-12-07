
const testimonials = [
  {
    id: 1,
    review:
      "Procured 350+ certified helmets and fall arrest belts for our Kochi Metro expansion subcontract. The RFQ enquiry turn-around took less than two hours and dispatch to Kalamassery was prompt.",
    name: "Rajeev Kumar",
    role: "Senior Safety Officer, Kochi Metro Phase Line",
    initials: "RK",
    avatar: "bg-[#F3E5FF]",
  },
  {
    id: 2,
    review:
      "The enquiry cart workflow makes institutional procurement seamless. We got genuine ISI-marked boots and nitrile cut-resistant gloves for our ship repair crew with GST credit compliance.",
    name: "Muhammed Shafi",
    role: "Procurement Lead, Malabar Marine & Infrastructure",
    initials: "MS",
    avatar: "bg-[#FFF8C7]",
  },
  {
    id: 3,
    review:
      "SURE SAFE is our regular vendor for road-work reflective suits and gumboots in Trivandrum. Reliable gear, no substandard counterfeit goods, and very reasonable rates for bulk consignments.",
    name: "Anand Nambiar",
    role: "Chief Civil Contractor, Vizhinjam Highway Project",
    initials: "AN",
    avatar: "bg-[#F3E5FF]",
  },
];

export default function Testimonials() {
  return (
    <section className="w-full overflow-hidden bg-[#F8F8FF] px-3 py-8 jakarta min-[375px]:px-4 sm:px-6 sm:py-12 lg:px-10 lg:py-20">

      {/* Heading */}
      <div className="mx-auto mb-6 max-w-[700px] text-center sm:mb-8">
        <h2 className="text-[21px] font-extrabold leading-[29px] tracking-[-0.75px] text-[#4B0082] min-[375px]:text-[23px] min-[375px]:leading-[32px] sm:text-[30px] sm:leading-[45px]">
          What Our Customers Say
        </h2>

        <p className="mx-auto mt-2 max-w-[95%] text-[11px] font-[500] leading-[19px] text-[#4B5563] min-[375px]:text-[12px] sm:mt-1 sm:text-[14px] sm:leading-normal">
          Trusted by project managers, safety officers, and contractors across Kerala.
        </p>
      </div>

      {/* Testimonials */}
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-4 min-[600px]:grid-cols-2 min-[600px]:gap-5 lg:grid-cols-3 lg:gap-6">

        {testimonials.map((item) => (
          <article
            key={item.id}
            className="flex min-w-0 flex-col rounded-[12px] border border-[#E5E7EB] bg-white px-3.5 py-4 shadow-sm transition-shadow duration-300 hover:shadow-md min-[375px]:px-4 sm:p-6"
          >
            {/* Star Rating */}
            <div className="flex shrink-0 items-center gap-[3px] text-[17px] leading-5 text-[#FFB800]">
              {Array.from({ length: 5 }).map((_, index) => (
                <span key={index}><svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5.33333 11.8958L8 10.3125L10.6875 11.8958L9.97917 8.89583L12.2917 6.91667L9.22917 6.64583L8 3.79167L6.77083 6.64583L3.70833 6.91667L6.04167 8.89583L5.33333 11.8958V11.8958M3.0625 15L4.375 9.45833L0 5.72917L5.75 5.22917L8 0L10.25 5.25L16 5.72917L11.625 9.45833L12.9375 15L8 12.0625L3.0625 15V15M8 8.0625V8.0625V8.0625V8.0625V8.0625V8.0625V8.0625V8.0625V8.0625V8.0625V8.0625V8.0625V8.0625V8.0625V8.0625" fill="#FFD400"/>
</svg>
</span>
              ))}
            </div>

            {/* Review */}
            <p className="mt-3 break-words text-[12px] font-[600] italic leading-[20px] text-[#273449] min-[375px]:text-[13px] min-[375px]:leading-[21px] sm:text-[14px] sm:leading-[22.75px]">
              "{item.review}"
            </p>

            {/* Divider */}
            <div className="my-4 h-px w-full shrink-0 bg-[#F0F0F0]" />

            {/* Customer Details */}
            <div className="flex min-w-0 items-center gap-3">

              {/* Avatar */}
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full leading-[21px] text-[13px] font-[800] text-[#4B0082] min-[375px]:h-10 min-[375px]:w-10 min-[375px]:text-[14px] ${item.avatar}`}
              >
                {item.initials}
              </div>

              {/* Name and Role */}
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-[13px] font-[700] leading-[16px] text-[#111827] sm:text-[14px] sm:leading-[14px]">
                  {item.name}
                </h3>

                <p className="mt-1 break-words text-[10px] font-[500] leading-[16px] text-[#6B7280] min-[375px]:text-[11px] sm:text-[12px] sm:leading-[18px]">
                  {item.role}
                </p>
              </div>
            </div>
          </article>
        ))}

      </div>
    </section>
  );
}
