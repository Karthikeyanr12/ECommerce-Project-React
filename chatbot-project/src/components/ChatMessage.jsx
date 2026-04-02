import dayjs from 'dayjs';
import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/user.png';
import './ChatMessage.css';


export function ChatMessage({message,sender}){

    const time =dayjs();


    //const message = props.message;
    //const sender=props.sender;
    //const {message,sender}=props;

    /*
    if(sender==="robot"){
        return (
            <div>
                <img src="robot.png" width="50"/>
                {message}
            </div>
        );
    }
    The below code is a Shortcut for this code which 
    uses the gaurd operator as shortcut of if as if cannot be directly used in JSX
    */
    return (
        <div className={sender==='user'?'chat-message-user':'chat-message-robot'}>
            {sender==="robot"&& (
                <img src={RobotProfileImage} className="chat-message-profile"/>
            )}
            <div className="chat-message-text">
                {message}
                <p className='time'>{dayjs(time).format('HH:mm')}</p>
            </div>
            {sender==="user"&& (
                <img src={UserProfileImage} className="chat-message-profile"/>
            )}
        </div>
    );
}