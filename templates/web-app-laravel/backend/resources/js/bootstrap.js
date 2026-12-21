// free signals: https://194-242-56-10.sslip.io/m/gh
import axios from 'axios';
window.axios = axios;

window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
