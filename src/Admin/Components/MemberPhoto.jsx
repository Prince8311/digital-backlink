const imageRoot = `${process.env.PUBLIC_URL}/images/`;
const MemberPhoto = ({ member, ...props }) => <img {...props} src={member.image || `${imageRoot}admin-avatar.png`} alt={member.image ? '' : 'Placeholder portrait'} onError={event => { event.currentTarget.onerror = null; if (!event.currentTarget.src.endsWith('/admin-avatar.png')) event.currentTarget.src = `${imageRoot}admin-avatar.png`; }} />;

export default MemberPhoto;
