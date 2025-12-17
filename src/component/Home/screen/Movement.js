import img1 from './images/d1.webp';
import img2 from './images/d2.webp';
import img3 from './images/d3.webp';
import img4 from './images/d4.webp';
import img5 from './images/d5.webp';
import './Movement.css';

function Movement(){
    return(
        <> <h3 className='text3'>MOVEMENT IN TIME</h3>
        <div className='il1'>
           <div ><img src={img1} className='iii'/></div>
            <div className='i2'>
                <div className='i3'>
                    <div><img src={img2} className='ii'/></div>
                    <div><img src={img3} className='ii1'/></div>
                </div>
                <div className='i3'>
                    <div><img src={img4} className='ii'/></div>
                     <div><img src={img5} className='ii1'/></div>
                </div>
            </div>
        </div>
        </>
    );
}
export default Movement;