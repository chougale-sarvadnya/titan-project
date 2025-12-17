import './Collections.css';
import img1 from './images/c1.webp';
import img2 from './images/c2.webp';
import img3 from './images/c3.webp';
import img4 from './images/c4.webp';
import img5 from './images/c5.webp';
import img6 from './images/c6.webp';
import img7 from './images/c7.webp';
import img8 from './images/c8.webp';

function Collections(){
    return(
        <>
        <h3 className="text4">COLLECTION</h3>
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
       
        
        </>
    );
}
export default Collections;