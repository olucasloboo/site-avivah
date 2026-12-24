import Post from './Post.jsx';
import { POSTS } from '../dados.js';

export default function Cultos() {
  return <div id="cultos">{POSTS.map((p, i) => <Post key={p.id} {...p} inverte={i % 2 === 1} />)}</div>;
}
