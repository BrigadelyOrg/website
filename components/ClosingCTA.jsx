import Cta from "@/components/cta/Cta";

/** The home page's closing band: the deep green call to action (free trial and demo). */
const ClosingCTA = () => {
  return (
    <div className="px-3 py-6 lg:px-4">
      <Cta
        stage="decision"
        tone="dark"
        placement="home-end"
        heading="Run your entire financial operation from one system."
        body="Start with payroll and compliance. Add vendor payments, expenses and cross-border payouts as you grow. Every payment tracked, every obligation met."
        className="mx-auto max-w-[88rem]"
      />
    </div>
  );
};

export default ClosingCTA;
