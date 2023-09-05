import Link from "next/link";

const Dashboard = () => {
  return ( 
    <>
    <section className="flex flex-row justify-between container mx-auto">
      <Link href={"/user/texts"}>Texts</Link>
      <Link href={"/user/images"}>Images</Link>
    </section>
    </>
   );
}
 
export default Dashboard;