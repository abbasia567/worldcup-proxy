module.exports = async (req, res) => {
    const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhNDNiMjFlZmU1YWQxNjA0ODFjOTZkZSIsImlhdCI6MTc4MjgyMTQwNywiZXhwIjoxNzkwMDc5MDA3fQ.yU_VRpGav4BX3ZF58Q0-ORWu1BxB_tKkN4xIDYk3pJQ';
    
    const url = `https://worldcup26.ir${req.url}`;
    const response = await fetch(url, {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    });
    
    const data = await response.text();
    res.setHeader('Content-Type', 'application/json');
    res.status(response.status).send(data);
};
