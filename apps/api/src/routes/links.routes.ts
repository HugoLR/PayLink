import { Router } from 'express';
import { createLink, listLinks, getLinkById } from '../links/links.controller';

const router = Router();

router.get('/', listLinks);
router.get('/:id', getLinkById);
router.post('/', createLink);

export default router;
