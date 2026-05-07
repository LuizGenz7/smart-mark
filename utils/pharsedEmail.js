export const pharsedEmail = (email) => {
    const split = email?.split('@')[0];
    const res = `@${split}.com`;

    return res;
}