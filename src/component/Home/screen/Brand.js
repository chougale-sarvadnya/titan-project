import './Collections.css';

import img1 from './images/e1.webp';
import img2 from './images/e2.webp';
import img3 from './images/e3.webp';
import img4 from './images/e4.webp';
import img5 from './images/e5.webp';
import img6 from './images/e6.webp';
import img7 from './images/e7.webp';
import img8 from './images/e8.webp';
import img9 from './images/e9.webp';
import img10 from './images/e10.webp';
import img11 from './images/e11.webp';
import img12 from './images/e12.webp';
// this are image for the last div
import image1 from './images/f1.svg';
import image2 from './images/f2.svg';
import image3 from './images/f3.svg';

function Brand(){
    return(
        <>
        <h3 className="text3">SHOP BY BRANDS</h3>
        <div className="row1">
                    <div className="c1">
                        <div><img src={img1} className='c' /></div>
                        <div><img src={img2} className='c' /></div>
                    </div>
                    <div className="c1">
                        <div><img src={img3} className='c' /></div>
                        <div><img src={img4} className='c' /></div>
                    </div>
                </div>
                <div className="row2">
                    <div className="c1">
                        <div><img src={img5} className='c' /></div>
                        <div><img src={img6} className='c' /></div>
                    </div>
                    <div className="c1">
                        <div><img src={img7} className='c' /></div>
                        <div><img src={img8} className='c' /></div>
                    </div>
                </div>
                <div className="row2">
                    <div className="c1">
                        <div><img src={img9} className='c' /></div>
                        <div><img src={img10} className='c' /></div>
                    </div>
                    <div className="c1">
                        <div><img src={img11} className='c' /></div>
                        <div><img src={img12} className='c' /></div>
                    </div>
                </div>
                <div className='hellodeal'>
                    <div className='hello1'><img src={image1} className='hello' /><p className='sty'>100% ORIGINAL</p></div>
                    <div className='hello2'><img src={image2} className='hello' /><p className='sty'>7 DAY RETURN</p></div>
                    <div className='hello3'><img src={image3} className='hello' /><p className='sty'>FREE SHIPPING</p></div>
                </div>
        </>
    );
}
export default Brand;