export const allowRoles = (...roles: string[]) => {
  return (req: any, res: any, next: any) => {

    const userRole = req.user?.role;

    if (!roles.includes(userRole)) {
      return res.status(403).json({
        message: "Access denied You are not Allow to access me"
      });
    }

    next();
  };
};