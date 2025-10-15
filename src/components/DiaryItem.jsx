import { getEmotionImage } from '../util/get-emotion-image';
import './DiaryItem.css';
import Button from './Button';
import { useNavigate } from 'react-router-dom';

export default function DiaryItem({ id, emotionId, createdDate, content }) {
   const nav = useNavigate();
   return (
      //id 설정하여 스타일 지정
      <div className="DiaryItem">
         <div onClick={() => nav(`/diary/${id}`)} className={`img_section img_section_${emotionId}`}>
            <img src={getEmotionImage(emotionId)} />
         </div>
         <div onClick={() => nav(`/diary/${id}`)} className="info_section">
            <div className="create_date">{new Date(createdDate).toLocaleDateString()}</div>
            <div className="content">{content}</div>
         </div>
         <div onClick={() => nav(`/edit/${id}`)} className="button_section">
            <Button text={'수정하기'} />
         </div>
      </div>
   );
}
