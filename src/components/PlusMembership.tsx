import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Crown,
  Check,
  UserPlus,
  Users,
  Headphones,
  Phone,
  MessageSquare,
  Mail,
  Sparkles,
  Trash2,
  ShieldCheck,
} from 'lucide-react';

interface FamilyMember {
  id: number;
  name: string;
  relation: string;
  email: string;
  status: 'active' | 'invited';
}

const planBenefits = [
  'AI recommendations across every section, refreshed daily',
  'Dedicated relationship agent with 15-minute priority callbacks',
  'Add up to 5 family members under one Plus plan',
  'Unlimited credit report refreshes and advanced reports',
  'Zero-fee assisted tax filing and loan refinancing support',
];

export const PlusMembership = () => {
  const [isPlus, setIsPlus] = useState(true);
  const [members, setMembers] = useState<FamilyMember[]>([
    { id: 1, name: 'Priya Sharma', relation: 'Spouse', email: 'priya@example.com', status: 'active' },
    { id: 2, name: 'Arjun Sharma', relation: 'Son', email: 'arjun@example.com', status: 'invited' },
  ]);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');

  const maxMembers = 5;

  const addMember = () => {
    if (!newName.trim() || !newEmail.trim() || members.length >= maxMembers) return;
    setMembers([
      ...members,
      { id: Date.now(), name: newName.trim(), relation: 'Family', email: newEmail.trim(), status: 'invited' },
    ]);
    setNewName('');
    setNewEmail('');
  };

  const removeMember = (id: number) => setMembers(members.filter((m) => m.id !== id));

  return (
    <div className="space-y-6">
      {/* Plan card */}
      <Card className="bg-gradient-to-r from-amber-50 via-orange-50 to-yellow-50 border-amber-200 shadow-md">
        <CardHeader>
          <CardTitle className="flex flex-wrap items-center gap-2 text-gray-800">
            <div className="p-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg">
              <Crown className="h-5 w-5 text-white" />
            </div>
            Fin360 Plus
            <Badge className={isPlus ? 'bg-amber-100 text-amber-800' : 'bg-gray-100 text-gray-700'}>
              {isPlus ? 'Active' : 'Not subscribed'}
            </Badge>
          </CardTitle>
          <p className="text-gray-600">
            {isPlus
              ? 'Your Plus membership renews on 12 Sep 2026 at ₹499/year.'
              : 'Upgrade for ₹499/year to unlock family members and agent support.'}
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <ul className="space-y-2">
            {planBenefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2 text-sm text-gray-700">
                <Check className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            {isPlus ? (
              <>
                <Button variant="outline" onClick={() => setIsPlus(false)}>
                  Cancel Membership
                </Button>
                <Button className="bg-amber-500 hover:bg-amber-600">Manage Billing</Button>
              </>
            ) : (
              <Button className="bg-amber-500 hover:bg-amber-600" onClick={() => setIsPlus(true)}>
                <Crown className="h-4 w-4 mr-2" />
                Upgrade to Plus
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Members */}
      <Card className="bg-white shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-orange-500" />
            Plus Members
            <Badge variant="outline" className="ml-2">
              {members.length}/{maxMembers}
            </Badge>
          </CardTitle>
          <p className="text-gray-600">Share your Plus benefits with family members on one plan</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {members.length === 0 && (
            <p className="text-sm text-gray-500">No members added yet.</p>
          )}
          {members.map((member) => (
            <div
              key={member.id}
              className="flex flex-wrap items-center justify-between gap-3 p-4 border border-gray-200 rounded-xl"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-semibold">
                  {member.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-gray-800">{member.name}</p>
                  <p className="text-sm text-gray-600">
                    {member.relation} • {member.email}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge className={member.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}>
                  {member.status === 'active' ? 'Active' : 'Invite sent'}
                </Badge>
                <Button variant="ghost" size="sm" onClick={() => removeMember(member.id)} aria-label={`Remove ${member.name}`}>
                  <Trash2 className="h-4 w-4 text-red-500" />
                </Button>
              </div>
            </div>
          ))}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
            <div>
              <Label htmlFor="memberName">Name</Label>
              <Input
                id="memberName"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Family member name"
              />
            </div>
            <div>
              <Label htmlFor="memberEmail">Email</Label>
              <Input
                id="memberEmail"
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="name@example.com"
              />
            </div>
            <div className="flex items-end">
              <Button
                className="w-full bg-orange-500 hover:bg-orange-600"
                onClick={addMember}
                disabled={members.length >= maxMembers}
              >
                <UserPlus className="h-4 w-4 mr-2" />
                Invite Member
              </Button>
            </div>
          </div>
          {members.length >= maxMembers && (
            <p className="text-sm text-gray-500">You have reached the {maxMembers} member limit for Plus.</p>
          )}
        </CardContent>
      </Card>

      {/* Agent support */}
      <Card className="bg-gradient-to-r from-purple-50 via-indigo-50 to-blue-50 border-purple-200 shadow-md">
        <CardHeader>
          <CardTitle className="flex flex-wrap items-center gap-2 text-gray-800">
            <div className="p-2 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg">
              <Headphones className="h-5 w-5 text-white" />
            </div>
            Agent Support
            <Badge className="bg-purple-100 text-purple-700">Plus exclusive</Badge>
          </CardTitle>
          <p className="text-gray-600">A dedicated relationship agent plus 24x7 AI assistance</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-white/70 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-semibold">
                N
              </div>
              <div>
                <p className="font-medium text-gray-800">Neha Verma</p>
                <p className="text-sm text-gray-600">Your relationship agent • Available 9 AM – 9 PM</p>
              </div>
            </div>
            <Badge className="bg-green-100 text-green-700 flex items-center gap-1">
              <ShieldCheck className="h-3 w-3" />
              Verified
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Button variant="outline" className="justify-start" disabled={!isPlus}>
              <Phone className="h-4 w-4 mr-2 text-purple-600" />
              Request Callback
            </Button>
            <Button variant="outline" className="justify-start" disabled={!isPlus}>
              <MessageSquare className="h-4 w-4 mr-2 text-purple-600" />
              Chat with Agent
            </Button>
            <Button variant="outline" className="justify-start" disabled={!isPlus}>
              <Mail className="h-4 w-4 mr-2 text-purple-600" />
              Email Agent
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-white/70 rounded-xl">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <Sparkles className="h-4 w-4 text-purple-600" />
              AI assistant answers instantly, then hands over to your agent when needed.
            </div>
            <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
              Open AI Assistant
            </Button>
          </div>

          {!isPlus && (
            <p className="text-sm text-gray-500">Agent support unlocks with a Fin360 Plus membership.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
