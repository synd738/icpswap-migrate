import {eo as q, ep as b, aC as i, aB as F, eq as N} from "./index-NygmfV9U.js";
import {F as h} from "./dfinity_wallet-CEYUCaCY.js";
import "./utils-CEzzEd5f.js";
import {u as y} from "./web3-BQMQBCb0.js";
const U = ({IDL: e}) => {
    const t = e.Variant({
        ok: e.Nat,
        err: e.Text
    })
      , n = e.Record({
        balance: e.Nat,
        available: e.Nat
    })
      , a = e.Variant({
        CommonError: e.Null,
        InternalError: e.Text,
        UnsupportedToken: e.Text,
        InsufficientFunds: e.Null
    })
      , r = e.Variant({
        ok: n,
        err: a
    })
      , c = e.Record({
        apr: e.Float64,
        day: e.Nat,
        rewardPerTime: e.Nat,
        time: e.Nat,
        stakingPool: e.Principal,
        stakingTokenPriceUSD: e.Float64,
        rewardTokenPriceUSD: e.Float64,
        stakingTokenDecimals: e.Nat,
        stakingTokenAmount: e.Float64,
        rewardTokenDecimals: e.Nat
    })
      , d = e.Variant({
        ok: e.Vec(c),
        err: e.Text
    })
      , k = e.Variant({
        ok: e.Tuple(e.Nat, e.Nat, e.Principal),
        err: e.Text
    })
      , g = e.Record({
        pendingReward: e.Nat,
        lastRewardTime: e.Nat,
        stakeAmount: e.Nat,
        rewardTokenBalance: e.Nat,
        rewardDebt: e.Nat,
        lastStakeTime: e.Nat,
        stakeTokenBalance: e.Nat
    })
      , u = e.Record({
        address: e.Text,
        standard: e.Text
    })
      , l = e.Record({
        userInfo: g,
        stakingToken: u,
        rewardToken: u,
        owner: e.Principal,
        stakingPool: e.Principal
    })
      , T = e.Record({
        content: e.Vec(l),
        offset: e.Nat,
        limit: e.Nat,
        totalElements: e.Nat
    })
      , p = e.Variant({
        ok: T,
        err: T
    })
      , S = e.Record({
        stakingTokenSymbol: e.Text,
        startTime: e.Nat,
        rewardTokenSymbol: e.Text,
        creator: e.Principal,
        stakingToken: u,
        rewardToken: u,
        rewardPerTime: e.Nat,
        name: e.Text,
        createTime: e.Nat,
        stakingTokenFee: e.Nat,
        rewardTokenFee: e.Nat,
        stakingTokenDecimals: e.Nat,
        bonusEndTime: e.Nat,
        rewardTokenDecimals: e.Nat,
        canisterId: e.Principal
    })
      , R = e.Record({
        content: e.Vec(S),
        offset: e.Nat,
        limit: e.Nat,
        totalElements: e.Nat
    })
      , f = e.Variant({
        ok: R,
        err: e.Text
    })
      , v = e.Record({
        ledgerId: e.Principal,
        value: e.Float64,
        price: e.Float64,
        amount: e.Float64,
        poolId: e.Principal
    })
      , x = e.Variant({
        ok: e.Bool,
        err: e.Text
    });
    return e.Service({
        computeStakingPool: e.Func([], [t], []),
        getCycleInfo: e.Func([], [r], []),
        getUSDPrice: e.Func([e.Text], [e.Float64], []),
        getVersion: e.Func([], [e.Text], ["query"]),
        queryAPR: e.Func([e.Principal, e.Nat, e.Nat], [d], ["query"]),
        queryIndexInfo: e.Func([], [k], ["query"]),
        queryPool: e.Func([e.Principal, e.Nat, e.Nat, e.Opt(e.Text), e.Opt(e.Text)], [p], ["query"]),
        queryStakingPool: e.Func([e.Nat, e.Nat], [f], ["query"]),
        queryUserStakedTokens: e.Func([e.Principal], [e.Vec(v)], ["query"]),
        syncStakingPool: e.Func([], [t], []),
        updateUser: e.Func([e.Principal, g], [x], [])
    })
}
  , B = ({IDL: e}) => {
    const t = e.Record({
        address: e.Text,
        standard: e.Text
    })
      , n = e.Record({
        stakingTokenSymbol: e.Text,
        startTime: e.Nat,
        rewardTokenSymbol: e.Text,
        stakingToken: t,
        rewardToken: t,
        rewardPerTime: e.Nat,
        name: e.Text,
        stakingTokenFee: e.Nat,
        rewardTokenFee: e.Nat,
        stakingTokenDecimals: e.Nat,
        bonusEndTime: e.Nat,
        rewardTokenDecimals: e.Nat
    })
      , a = e.Variant({
        ok: e.Principal,
        err: e.Text
    })
      , r = e.Variant({
        ok: e.Bool,
        err: e.Text
    })
      , c = e.Record({
        rewardAmount: e.Float64,
        stakingAmount: e.Float64,
        rewardTokenPrice: e.Float64,
        rewardTokenCanisterId: e.Text,
        stakingTokenCanisterId: e.Text,
        stakingTokenPrice: e.Float64,
        stakingTokenAmount: e.Nat,
        rewardTokenAmount: e.Nat
    })
      , d = e.Variant({
        ok: e.Vec(c),
        err: e.Text
    })
      , k = e.Record({
        stakingTokenSymbol: e.Text,
        startTime: e.Nat,
        rewardTokenSymbol: e.Text,
        creator: e.Principal,
        stakingToken: t,
        rewardToken: t,
        rewardPerTime: e.Nat,
        name: e.Text,
        createTime: e.Nat,
        stakingTokenFee: e.Nat,
        rewardTokenFee: e.Nat,
        stakingTokenDecimals: e.Nat,
        bonusEndTime: e.Nat,
        rewardTokenDecimals: e.Nat,
        canisterId: e.Principal
    })
      , g = e.Record({
        content: e.Vec(k),
        offset: e.Nat,
        limit: e.Nat,
        totalElements: e.Nat
    })
      , u = e.Variant({
        ok: g,
        err: g
    })
      , l = e.Variant({
        CommonError: e.Null,
        InternalError: e.Text,
        UnsupportedToken: e.Text,
        InsufficientFunds: e.Null
    })
      , T = e.Variant({
        ok: e.Vec(e.Principal),
        err: l
    })
      , p = e.Record({
        balance: e.Nat,
        available: e.Nat
    })
      , S = e.Variant({
        ok: p,
        err: l
    })
      , R = e.Record({
        valueOfStaking: e.Float64,
        valueOfRewarded: e.Float64,
        totalStaker: e.Nat,
        valueOfRewardsInProgress: e.Float64,
        totalPools: e.Nat
    })
      , f = e.Variant({
        ok: R,
        err: e.Text
    })
      , v = e.Variant({
        ok: e.Record({
            governanceCid: e.Opt(e.Principal),
            userIndexCid: e.Principal,
            feeReceiverCid: e.Principal
        }),
        err: l
    })
      , x = e.Variant({
        ok: e.Tuple(e.Text, e.Text, e.Nat, e.Nat, e.Bool),
        err: e.Text
    })
      , w = e.Variant({
        ok: c,
        err: e.Text
    })
      , V = e.Variant({
        ok: k,
        err: e.Text
    })
      , P = e.Variant({
        ok: e.Nat,
        err: e.Text
    });
    return e.Service({
        addStakingPoolControllers: e.Func([e.Principal, e.Vec(e.Principal)], [], []),
        createStakingPool: e.Func([n], [a], []),
        deleteStakingPool: e.Func([e.Principal], [r], []),
        findPoolStatInfo: e.Func([], [d], ["query"]),
        findStakingPoolPage: e.Func([e.Opt(e.Nat), e.Nat, e.Nat], [u], ["query"]),
        findStakingPoolPageV2: e.Func([e.Opt(e.Nat), e.Nat, e.Nat, e.Opt(e.Text), e.Opt(e.Text)], [u], ["query"]),
        getAdmins: e.Func([], [T], ["query"]),
        getCycleInfo: e.Func([], [S], []),
        getGlobalData: e.Func([], [f], ["query"]),
        getInitArgs: e.Func([], [v], ["query"]),
        getOperationInfo: e.Func([], [x], ["query"]),
        getPoolStatInfo: e.Func([e.Principal], [w], ["query"]),
        getStakingPool: e.Func([e.Principal], [V], ["query"]),
        getVersion: e.Func([], [e.Text], ["query"]),
        removeStakingPoolControllers: e.Func([e.Principal, e.Vec(e.Principal)], [], []),
        setAdmins: e.Func([e.Vec(e.Principal)], [], []),
        setRewardFee: e.Func([e.Nat], [r], []),
        setStakingPoolAdmins: e.Func([e.Principal, e.Vec(e.Principal)], [], []),
        setStakingPoolTime: e.Func([e.Principal, e.Nat, e.Nat], [V], []),
        setUpdateGlobalDataState: e.Func([e.Bool], [r], []),
        setUserIndexCanister: e.Func([e.Principal], [r], []),
        stopStakingPool: e.Func([e.Principal], [V], []),
        stopTimer: e.Func([], [], []),
        unclaimdRewardFee: e.Func([e.Principal], [P], [])
    })
}
  , A = ({IDL: e}) => {
    const t = e.Variant({
        ok: e.Text,
        err: e.Text
    })
      , n = e.Variant({
        withdraw: e.Null,
        liquidate: e.Null,
        deposit: e.Null,
        unstake: e.Null,
        stake: e.Null,
        harvest: e.Null
    })
      , a = e.Variant({
        stakeToken: e.Null,
        rewardToken: e.Null
    })
      , r = e.Record({
        to: e.Principal,
        stakingTokenSymbol: e.Text,
        result: e.Text,
        rewardTokenSymbol: e.Text,
        stakingToken: e.Text,
        rewardToken: e.Text,
        stakingStandard: e.Text,
        transType: n,
        from: e.Principal,
        transTokenType: a,
        errMsg: e.Text,
        rewardStandard: e.Text,
        timestamp: e.Nat,
        stakingTokenDecimals: e.Nat,
        amount: e.Nat,
        rewardTokenDecimals: e.Nat
    })
      , c = e.Record({
        content: e.Vec(r),
        offset: e.Nat,
        limit: e.Nat,
        totalElements: e.Nat
    })
      , d = e.Variant({
        ok: c,
        err: e.Text
    })
      , k = e.Variant({
        CommonError: e.Null,
        InternalError: e.Text,
        UnsupportedToken: e.Text,
        InsufficientFunds: e.Null
    })
      , g = e.Variant({
        ok: e.Vec(e.Tuple(e.Nat, r)),
        err: k
    })
      , u = e.Record({
        pendingReward: e.Nat,
        lastRewardTime: e.Nat,
        stakeAmount: e.Nat,
        rewardTokenBalance: e.Nat,
        rewardDebt: e.Nat,
        lastStakeTime: e.Nat,
        stakeTokenBalance: e.Nat
    })
      , l = e.Record({
        content: e.Vec(e.Tuple(e.Principal, u)),
        offset: e.Nat,
        limit: e.Nat,
        totalElements: e.Nat
    })
      , T = e.Variant({
        ok: l,
        err: e.Text
    })
      , p = e.Variant({
        ok: e.Vec(e.Principal),
        err: k
    })
      , S = e.Record({
        balance: e.Nat,
        available: e.Nat
    })
      , R = e.Variant({
        ok: S,
        err: k
    })
      , f = e.Record({
        address: e.Text,
        standard: e.Text
    })
      , v = e.Variant({
        pending: e.Null,
        liquidation: e.Null,
        liquidated: e.Null
    })
      , x = e.Record({
        stakingTokenSymbol: e.Text,
        startTime: e.Nat,
        lastRewardTime: e.Nat,
        totalDeposit: e.Nat,
        rewardTokenSymbol: e.Text,
        creator: e.Principal,
        stakingToken: f,
        rewardToken: f,
        totalUnstaked: e.Float64,
        rewardPerTime: e.Nat,
        totalHarvest: e.Float64,
        name: e.Text,
        liquidationStatus: v,
        createTime: e.Nat,
        stakingTokenFee: e.Nat,
        rewardFee: e.Nat,
        rewardDebt: e.Nat,
        rewardTokenFee: e.Nat,
        accPerShare: e.Nat,
        stakingTokenDecimals: e.Nat,
        bonusEndTime: e.Nat,
        totalStaked: e.Float64,
        rewardTokenDecimals: e.Nat,
        feeReceiverCid: e.Principal
    })
      , w = e.Variant({
        ok: x,
        err: e.Text
    })
      , V = e.Variant({
        ok: u,
        err: e.Text
    })
      , P = e.Variant({
        ok: e.Nat,
        err: e.Text
    })
      , _ = e.Variant({
        ok: e.Bool,
        err: e.Text
    })
      , C = e.Record({
        startTime: e.Nat,
        rewardPerTime: e.Nat,
        bonusEndTime: e.Nat
    });
    return e.Service({
        claim: e.Func([], [t], []),
        deposit: e.Func([], [t], []),
        depositFrom: e.Func([e.Nat], [t], []),
        findRewardRecordPage: e.Func([e.Opt(e.Principal), e.Nat, e.Nat], [d], ["query"]),
        findStakingRecordPage: e.Func([e.Opt(e.Principal), e.Nat, e.Nat], [d], ["query"]),
        findTransferRecord: e.Func([], [g], ["query"]),
        findUserInfo: e.Func([e.Nat, e.Nat], [T], ["query"]),
        getAdmins: e.Func([], [p], ["query"]),
        getCycleInfo: e.Func([], [R], []),
        getPoolInfo: e.Func([], [w], ["query"]),
        getUserInfo: e.Func([e.Principal], [V], ["query"]),
        getVersion: e.Func([], [e.Text], ["query"]),
        harvest: e.Func([], [P], []),
        liquidation: e.Func([], [t], []),
        pendingReward: e.Func([e.Principal], [P], ["query"]),
        refundRewardToken: e.Func([], [t], []),
        refundUserToken: e.Func([], [t], []),
        removeTransferRecord: e.Func([e.Nat, e.Bool], [_], []),
        setAdmins: e.Func([e.Vec(e.Principal)], [], []),
        stake: e.Func([], [P], []),
        stop: e.Func([], [w], []),
        unclaimdRewardFee: e.Func([], [P], ["query"]),
        unstake: e.Func([e.Nat], [P], []),
        updateStakingPool: e.Func([C], [w], []),
        withdraw: e.Func([e.Bool, e.Nat], [t], []),
        withdrawRewardFee: e.Func([], [t], [])
    })
}
  , m = e => q.create({
    actorName: b.StakingTokenController,
    identity: e,
    idlFactory: B
})
  , s = (e, t) => q.create({
    canisterId: e,
    actorName: b.TokenPool,
    identity: t,
    idlFactory: A
})
  , J = e => q.create({
    actorName: b.StakeIndex,
    identity: e,
    idlFactory: U
});
var o = function(e, t, n, a) {
    function r(c) {
        return c instanceof n ? c : new n(function(d) {
            d(c)
        }
        )
    }
    return new (n || (n = Promise))(function(c, d) {
        function k(l) {
            try {
                u(a.next(l))
            } catch (T) {
                d(T)
            }
        }
        function g(l) {
            try {
                u(a.throw(l))
            } catch (T) {
                d(T)
            }
        }
        function u(l) {
            l.done ? c(l.value) : r(l.value).then(k, g)
        }
        u((a = a.apply(e, t || [])).next())
    }
    )
};
function X(e) {
    return o(this, void 0, void 0, function*() {
        return i(yield(yield m(!0)).createStakingPool(e))
    })
}
function E(e, t, n) {
    return o(this, void 0, void 0, function*() {
        return i(yield(yield m()).findStakingPoolPage(F(e), BigInt(t), BigInt(n))).data
    })
}
function Y(e, t, n) {
    return y({
        queryKey: ["useStakingPools", void 0, t, n],
        queryFn: () => o(this, void 0, void 0, function*() {
            if (N(t, n))
                return yield E(e, t, n)
        }),
        enabled: N(t, n)
    })
}
function O({state: e, offset: t, limit: n, rewardTokenId: a, stakeTokenId: r}) {
    return o(this, void 0, void 0, function*() {
        return i(yield(yield m()).findStakingPoolPageV2(F(e), BigInt(t), BigInt(n), F(r), F(a))).data
    })
}
function Z({state: e, offset: t, limit: n, rewardTokenId: a, stakeTokenId: r}) {
    return y({
        queryKey: ["useStakePools", e?.toString(), t, n, a, r],
        queryFn: () => o(this, void 0, void 0, function*() {
            if (N(t, n))
                return yield O({
                    state: e,
                    offset: t,
                    limit: n,
                    rewardTokenId: a,
                    stakeTokenId: r
                })
        }),
        enabled: N(t, n)
    })
}
function I() {
    return o(this, void 0, void 0, function*() {
        return i(yield(yield m()).getGlobalData()).data
    })
}
function D(e) {
    return o(this, void 0, void 0, function*() {
        return i(yield(yield m()).getStakingPool(h.fromText(e))).data
    })
}
function K(e) {
    return o(this, void 0, void 0, function*() {
        return i(yield(yield s(e)).getPoolInfo()).data
    })
}
function L(e, t) {
    return y({
        queryKey: ["useStakingTokenPool", e, t],
        queryFn: () => o(this, void 0, void 0, function*() {
            if (e)
                return yield K(e)
        }),
        enabled: !!e
    })
}
function ee(e, t) {
    return o(this, void 0, void 0, function*() {
        return i(yield(yield s(e)).getUserInfo(t)).data
    })
}
function G(e) {
    return o(this, void 0, void 0, function*() {
        return i(yield(yield s(e)).getCycleInfo()).data
    })
}
function te(e, t) {
    return y({
        queryKey: ["useStakingPoolCycles", e, t],
        queryFn: () => o(this, void 0, void 0, function*() {
            if (e)
                return yield G(e)
        }),
        enabled: !!e
    })
}
function ne(e) {
    return o(this, void 0, void 0, function*() {
        return i(yield(yield s(e, !0)).claim())
    })
}
function ae(e) {
    return o(this, void 0, void 0, function*() {
        return i(yield(yield s(e, !0)).deposit())
    })
}
function oe(e, t) {
    return o(this, void 0, void 0, function*() {
        return i(yield(yield s(e, !0)).depositFrom(t))
    })
}
function re(e) {
    return o(this, void 0, void 0, function*() {
        return i(yield(yield s(e, !0)).harvest())
    })
}
function ie(e) {
    return o(this, void 0, void 0, function*() {
        return i(yield(yield s(e, !0)).stake())
    })
}
function le(e, t, n) {
    return o(this, void 0, void 0, function*() {
        return i(yield(yield s(e, !0)).withdraw(t, n))
    })
}
function ue(e, t) {
    return o(this, void 0, void 0, function*() {
        return i(yield(yield s(e, !0)).unstake(t))
    })
}
function H(e, t, n, a) {
    return o(this, void 0, void 0, function*() {
        return i(yield(yield s(e)).findStakingRecordPage(F(t), BigInt(n), BigInt(a))).data
    })
}
function ce(e, t, n, a, r) {
    return y({
        queryKey: ["useStakingPoolTransactions", e, void 0, n, a, r],
        queryFn: () => o(this, void 0, void 0, function*() {
            if (!(!e || !N(n, a)))
                return yield H(e, t, n, a)
        }),
        enabled: !!e && N(n, a)
    })
}
function $(e, t, n, a) {
    return o(this, void 0, void 0, function*() {
        return i(yield(yield s(e)).findRewardRecordPage(F(t), BigInt(n), BigInt(a))).data
    })
}
function se(e, t, n, a, r) {
    return y({
        queryKey: ["useStakingPoolClaimTransactions", e, void 0, n, a, r],
        queryFn: () => o(this, void 0, void 0, function*() {
            if (!(!e || !N(n, a)))
                return yield $(e, t, n, a)
        }),
        enabled: !!e && N(n, a)
    })
}
function j(e) {
    return o(this, void 0, void 0, function*() {
        return i(yield(yield m()).getPoolStatInfo(h.fromText(e))).data
    })
}
function de(e, t) {
    return y({
        queryKey: ["useStakePoolStatInfo", e, t],
        queryFn: () => o(this, void 0, void 0, function*() {
            if (e)
                return yield j(e)
        }),
        enabled: !!e
    })
}
export {te as a, se as b, Y as c, ce as d, D as e, O as f, I as g, Z as h, de as i, K as j, ee as k, s as l, le as m, re as n, ae as o, oe as p, ie as q, ne as r, J as s, ue as t, L as u, X as v};
