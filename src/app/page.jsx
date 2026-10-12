import { ShopProvider } from '@/context/ShopContext';
import Preloader from '@/components/Preloader';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Philosophy from '@/components/Philosophy';
import Composition from '@/components/Composition';
import Collection from '@/components/Collection';
import Discover from '@/components/Discover';
import Notes from '@/components/Notes';
import Ingredients from '@/components/Ingredients';
import DiscoverySet from '@/components/DiscoverySet';
import Final from '@/components/Final';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';
import ProductDialog from '@/components/ProductDialog';
import CartDialog from '@/components/CartDialog';
import Cursor from '@/components/Cursor';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <ShopProvider>
      <Preloader />
      <Nav />
      <main>
        <Hero />
        <Philosophy />
        <Composition />
        <Collection />
        <Discover />
        <Notes />
        <Ingredients />
        <DiscoverySet />
        <Final />
        <Newsletter />
      </main>
      <Footer />
      <ProductDialog />
      <CartDialog />
      <Cursor />
      <Motion />
    </ShopProvider>
  );
}
