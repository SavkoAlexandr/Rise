import './common/config.js';
import app from './app.js';
import { PORT } from './common/config.js';

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
