import img1 from './images/him.webp';
import img2 from './images/her.webp';

function Fashion() {
  return (
    <div className="Fashion">
     <div className='fashion-him-her'>
     <div className='him'>
        <img src={img1}className='him'></img>
        </div>
        <div className='her'>
            <img src={img2}className='her'></img>
        </div>
        </div>
    </div>
  );
}

export default Fashion;
