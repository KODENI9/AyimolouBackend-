import { Request, Response } from 'express';
import { db } from '../configs/firebase';

export const createOrder = async (req: Request, res: Response) => {
  try {
    const orderData = req.body;
    console.log("Données reçues :", orderData); // Log 1

    const docRef = await db.collection('orders').add({
      ...orderData,
      createdAt: new Date()
    });

    res.status(201).json({ id: docRef.id, message: "Commande reçue !" });
  } catch (error) {
    console.error("ERREUR FIREBASE :", error); // <--- AJOUTE CECI pour voir le vrai problème
    res.status(500).json({ error: "Erreur lors de la commande", details: error });
  }
};