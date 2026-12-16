--- 
title: views_iam_policies
hide_title: false
hide_table_of_contents: false
keywords:
  - views_iam_policies
  - logging
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the views_iam_policies resource in the google logging service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>views_iam_policies</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="views_iam_policies" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.logging.views_iam_policies" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_locations_buckets_views_get_iam_policy"
    values={[
        { label: 'folders_locations_buckets_views_get_iam_policy', value: 'folders_locations_buckets_views_get_iam_policy' },
        { label: 'organizations_locations_buckets_views_get_iam_policy', value: 'organizations_locations_buckets_views_get_iam_policy' },
        { label: 'projects_locations_buckets_views_get_iam_policy', value: 'projects_locations_buckets_views_get_iam_policy' },
        { label: 'locations_buckets_views_get_iam_policy', value: 'locations_buckets_views_get_iam_policy' }
    ]}
>
<TabItem value="folders_locations_buckets_views_get_iam_policy">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="condition" /></td>
    <td><code>object</code></td>
    <td>The condition that is associated with this binding.If the condition evaluates to true, then this binding applies to the current request.If the condition evaluates to false, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies). (id: Expr)</td>
</tr>
<tr>
    <td><CopyableCode code="members" /></td>
    <td><code>array</code></td>
    <td>Specifies the principals requesting access for a Google Cloud resource. members can have the following values: allUsers: A special identifier that represents anyone who is on the internet; with or without a Google account. allAuthenticatedUsers: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. user:&#123;emailid&#125;: An email address that represents a specific Google account. For example, alice@example.com . serviceAccount:&#123;emailid&#125;: An email address that represents a Google service account. For example, my-other-app@appspot.gserviceaccount.com. serviceAccount:&#123;projectid&#125;.svc.id.goog[&#123;namespace&#125;/&#123;kubernetes-sa&#125;]: An identifier for a Kubernetes service account (https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, my-project.svc.id.goog[my-namespace/my-kubernetes-sa]. group:&#123;emailid&#125;: An email address that represents a Google group. For example, admins@example.com. domain:&#123;domain&#125;: The G Suite domain (primary) that represents all the users of that domain. For example, google.com or example.com. principal://iam.googleapis.com/locations/global/workforcePools/&#123;pool_id&#125;/subject/&#123;subject_attribute_value&#125;: A single identity in a workforce identity pool. principalSet://iam.googleapis.com/locations/global/workforcePools/&#123;pool_id&#125;/group/&#123;group_id&#125;: All workforce identities in a group. principalSet://iam.googleapis.com/locations/global/workforcePools/&#123;pool_id&#125;/attribute.&#123;attribute_name&#125;/&#123;attribute_value&#125;: All workforce identities with a specific attribute value. principalSet://iam.googleapis.com/locations/global/workforcePools/&#123;pool_id&#125;/*: All identities in a workforce identity pool. principal://iam.googleapis.com/projects/&#123;project_number&#125;/locations/global/workloadIdentityPools/&#123;pool_id&#125;/subject/&#123;subject_attribute_value&#125;: A single identity in a workload identity pool. principalSet://iam.googleapis.com/projects/&#123;project_number&#125;/locations/global/workloadIdentityPools/&#123;pool_id&#125;/group/&#123;group_id&#125;: A workload identity pool group. principalSet://iam.googleapis.com/projects/&#123;project_number&#125;/locations/global/workloadIdentityPools/&#123;pool_id&#125;/attribute.&#123;attribute_name&#125;/&#123;attribute_value&#125;: All identities in a workload identity pool with a certain attribute. principalSet://iam.googleapis.com/projects/&#123;project_number&#125;/locations/global/workloadIdentityPools/&#123;pool_id&#125;/*: All identities in a workload identity pool. deleted:user:&#123;emailid&#125;?uid=&#123;uniqueid&#125;: An email address (plus unique identifier) representing a user that has been recently deleted. For example, alice@example.com?uid=123456789012345678901. If the user is recovered, this value reverts to user:&#123;emailid&#125; and the recovered user retains the role in the binding. deleted:serviceAccount:&#123;emailid&#125;?uid=&#123;uniqueid&#125;: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901. If the service account is undeleted, this value reverts to serviceAccount:&#123;emailid&#125; and the undeleted service account retains the role in the binding. deleted:group:&#123;emailid&#125;?uid=&#123;uniqueid&#125;: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, admins@example.com?uid=123456789012345678901. If the group is recovered, this value reverts to group:&#123;emailid&#125; and the recovered group retains the role in the binding. deleted:principal://iam.googleapis.com/locations/global/workforcePools/&#123;pool_id&#125;/subject/&#123;subject_attribute_value&#125;: Deleted single identity in a workforce identity pool. For example, deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value.</td>
</tr>
<tr>
    <td><CopyableCode code="role" /></td>
    <td><code>string</code></td>
    <td>Role that is assigned to the list of members, or principals. For example, roles/viewer, roles/editor, or roles/owner.For an overview of the IAM roles and permissions, see the IAM documentation (https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see here (https://cloud.google.com/iam/docs/understanding-roles).</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_buckets_views_get_iam_policy">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="condition" /></td>
    <td><code>object</code></td>
    <td>The condition that is associated with this binding.If the condition evaluates to true, then this binding applies to the current request.If the condition evaluates to false, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies). (id: Expr)</td>
</tr>
<tr>
    <td><CopyableCode code="members" /></td>
    <td><code>array</code></td>
    <td>Specifies the principals requesting access for a Google Cloud resource. members can have the following values: allUsers: A special identifier that represents anyone who is on the internet; with or without a Google account. allAuthenticatedUsers: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. user:&#123;emailid&#125;: An email address that represents a specific Google account. For example, alice@example.com . serviceAccount:&#123;emailid&#125;: An email address that represents a Google service account. For example, my-other-app@appspot.gserviceaccount.com. serviceAccount:&#123;projectid&#125;.svc.id.goog[&#123;namespace&#125;/&#123;kubernetes-sa&#125;]: An identifier for a Kubernetes service account (https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, my-project.svc.id.goog[my-namespace/my-kubernetes-sa]. group:&#123;emailid&#125;: An email address that represents a Google group. For example, admins@example.com. domain:&#123;domain&#125;: The G Suite domain (primary) that represents all the users of that domain. For example, google.com or example.com. principal://iam.googleapis.com/locations/global/workforcePools/&#123;pool_id&#125;/subject/&#123;subject_attribute_value&#125;: A single identity in a workforce identity pool. principalSet://iam.googleapis.com/locations/global/workforcePools/&#123;pool_id&#125;/group/&#123;group_id&#125;: All workforce identities in a group. principalSet://iam.googleapis.com/locations/global/workforcePools/&#123;pool_id&#125;/attribute.&#123;attribute_name&#125;/&#123;attribute_value&#125;: All workforce identities with a specific attribute value. principalSet://iam.googleapis.com/locations/global/workforcePools/&#123;pool_id&#125;/*: All identities in a workforce identity pool. principal://iam.googleapis.com/projects/&#123;project_number&#125;/locations/global/workloadIdentityPools/&#123;pool_id&#125;/subject/&#123;subject_attribute_value&#125;: A single identity in a workload identity pool. principalSet://iam.googleapis.com/projects/&#123;project_number&#125;/locations/global/workloadIdentityPools/&#123;pool_id&#125;/group/&#123;group_id&#125;: A workload identity pool group. principalSet://iam.googleapis.com/projects/&#123;project_number&#125;/locations/global/workloadIdentityPools/&#123;pool_id&#125;/attribute.&#123;attribute_name&#125;/&#123;attribute_value&#125;: All identities in a workload identity pool with a certain attribute. principalSet://iam.googleapis.com/projects/&#123;project_number&#125;/locations/global/workloadIdentityPools/&#123;pool_id&#125;/*: All identities in a workload identity pool. deleted:user:&#123;emailid&#125;?uid=&#123;uniqueid&#125;: An email address (plus unique identifier) representing a user that has been recently deleted. For example, alice@example.com?uid=123456789012345678901. If the user is recovered, this value reverts to user:&#123;emailid&#125; and the recovered user retains the role in the binding. deleted:serviceAccount:&#123;emailid&#125;?uid=&#123;uniqueid&#125;: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901. If the service account is undeleted, this value reverts to serviceAccount:&#123;emailid&#125; and the undeleted service account retains the role in the binding. deleted:group:&#123;emailid&#125;?uid=&#123;uniqueid&#125;: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, admins@example.com?uid=123456789012345678901. If the group is recovered, this value reverts to group:&#123;emailid&#125; and the recovered group retains the role in the binding. deleted:principal://iam.googleapis.com/locations/global/workforcePools/&#123;pool_id&#125;/subject/&#123;subject_attribute_value&#125;: Deleted single identity in a workforce identity pool. For example, deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value.</td>
</tr>
<tr>
    <td><CopyableCode code="role" /></td>
    <td><code>string</code></td>
    <td>Role that is assigned to the list of members, or principals. For example, roles/viewer, roles/editor, or roles/owner.For an overview of the IAM roles and permissions, see the IAM documentation (https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see here (https://cloud.google.com/iam/docs/understanding-roles).</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_buckets_views_get_iam_policy">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="condition" /></td>
    <td><code>object</code></td>
    <td>The condition that is associated with this binding.If the condition evaluates to true, then this binding applies to the current request.If the condition evaluates to false, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies). (id: Expr)</td>
</tr>
<tr>
    <td><CopyableCode code="members" /></td>
    <td><code>array</code></td>
    <td>Specifies the principals requesting access for a Google Cloud resource. members can have the following values: allUsers: A special identifier that represents anyone who is on the internet; with or without a Google account. allAuthenticatedUsers: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. user:&#123;emailid&#125;: An email address that represents a specific Google account. For example, alice@example.com . serviceAccount:&#123;emailid&#125;: An email address that represents a Google service account. For example, my-other-app@appspot.gserviceaccount.com. serviceAccount:&#123;projectid&#125;.svc.id.goog[&#123;namespace&#125;/&#123;kubernetes-sa&#125;]: An identifier for a Kubernetes service account (https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, my-project.svc.id.goog[my-namespace/my-kubernetes-sa]. group:&#123;emailid&#125;: An email address that represents a Google group. For example, admins@example.com. domain:&#123;domain&#125;: The G Suite domain (primary) that represents all the users of that domain. For example, google.com or example.com. principal://iam.googleapis.com/locations/global/workforcePools/&#123;pool_id&#125;/subject/&#123;subject_attribute_value&#125;: A single identity in a workforce identity pool. principalSet://iam.googleapis.com/locations/global/workforcePools/&#123;pool_id&#125;/group/&#123;group_id&#125;: All workforce identities in a group. principalSet://iam.googleapis.com/locations/global/workforcePools/&#123;pool_id&#125;/attribute.&#123;attribute_name&#125;/&#123;attribute_value&#125;: All workforce identities with a specific attribute value. principalSet://iam.googleapis.com/locations/global/workforcePools/&#123;pool_id&#125;/*: All identities in a workforce identity pool. principal://iam.googleapis.com/projects/&#123;project_number&#125;/locations/global/workloadIdentityPools/&#123;pool_id&#125;/subject/&#123;subject_attribute_value&#125;: A single identity in a workload identity pool. principalSet://iam.googleapis.com/projects/&#123;project_number&#125;/locations/global/workloadIdentityPools/&#123;pool_id&#125;/group/&#123;group_id&#125;: A workload identity pool group. principalSet://iam.googleapis.com/projects/&#123;project_number&#125;/locations/global/workloadIdentityPools/&#123;pool_id&#125;/attribute.&#123;attribute_name&#125;/&#123;attribute_value&#125;: All identities in a workload identity pool with a certain attribute. principalSet://iam.googleapis.com/projects/&#123;project_number&#125;/locations/global/workloadIdentityPools/&#123;pool_id&#125;/*: All identities in a workload identity pool. deleted:user:&#123;emailid&#125;?uid=&#123;uniqueid&#125;: An email address (plus unique identifier) representing a user that has been recently deleted. For example, alice@example.com?uid=123456789012345678901. If the user is recovered, this value reverts to user:&#123;emailid&#125; and the recovered user retains the role in the binding. deleted:serviceAccount:&#123;emailid&#125;?uid=&#123;uniqueid&#125;: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901. If the service account is undeleted, this value reverts to serviceAccount:&#123;emailid&#125; and the undeleted service account retains the role in the binding. deleted:group:&#123;emailid&#125;?uid=&#123;uniqueid&#125;: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, admins@example.com?uid=123456789012345678901. If the group is recovered, this value reverts to group:&#123;emailid&#125; and the recovered group retains the role in the binding. deleted:principal://iam.googleapis.com/locations/global/workforcePools/&#123;pool_id&#125;/subject/&#123;subject_attribute_value&#125;: Deleted single identity in a workforce identity pool. For example, deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value.</td>
</tr>
<tr>
    <td><CopyableCode code="role" /></td>
    <td><code>string</code></td>
    <td>Role that is assigned to the list of members, or principals. For example, roles/viewer, roles/editor, or roles/owner.For an overview of the IAM roles and permissions, see the IAM documentation (https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see here (https://cloud.google.com/iam/docs/understanding-roles).</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="locations_buckets_views_get_iam_policy">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="condition" /></td>
    <td><code>object</code></td>
    <td>The condition that is associated with this binding.If the condition evaluates to true, then this binding applies to the current request.If the condition evaluates to false, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies). (id: Expr)</td>
</tr>
<tr>
    <td><CopyableCode code="members" /></td>
    <td><code>array</code></td>
    <td>Specifies the principals requesting access for a Google Cloud resource. members can have the following values: allUsers: A special identifier that represents anyone who is on the internet; with or without a Google account. allAuthenticatedUsers: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. user:&#123;emailid&#125;: An email address that represents a specific Google account. For example, alice@example.com . serviceAccount:&#123;emailid&#125;: An email address that represents a Google service account. For example, my-other-app@appspot.gserviceaccount.com. serviceAccount:&#123;projectid&#125;.svc.id.goog[&#123;namespace&#125;/&#123;kubernetes-sa&#125;]: An identifier for a Kubernetes service account (https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, my-project.svc.id.goog[my-namespace/my-kubernetes-sa]. group:&#123;emailid&#125;: An email address that represents a Google group. For example, admins@example.com. domain:&#123;domain&#125;: The G Suite domain (primary) that represents all the users of that domain. For example, google.com or example.com. principal://iam.googleapis.com/locations/global/workforcePools/&#123;pool_id&#125;/subject/&#123;subject_attribute_value&#125;: A single identity in a workforce identity pool. principalSet://iam.googleapis.com/locations/global/workforcePools/&#123;pool_id&#125;/group/&#123;group_id&#125;: All workforce identities in a group. principalSet://iam.googleapis.com/locations/global/workforcePools/&#123;pool_id&#125;/attribute.&#123;attribute_name&#125;/&#123;attribute_value&#125;: All workforce identities with a specific attribute value. principalSet://iam.googleapis.com/locations/global/workforcePools/&#123;pool_id&#125;/*: All identities in a workforce identity pool. principal://iam.googleapis.com/projects/&#123;project_number&#125;/locations/global/workloadIdentityPools/&#123;pool_id&#125;/subject/&#123;subject_attribute_value&#125;: A single identity in a workload identity pool. principalSet://iam.googleapis.com/projects/&#123;project_number&#125;/locations/global/workloadIdentityPools/&#123;pool_id&#125;/group/&#123;group_id&#125;: A workload identity pool group. principalSet://iam.googleapis.com/projects/&#123;project_number&#125;/locations/global/workloadIdentityPools/&#123;pool_id&#125;/attribute.&#123;attribute_name&#125;/&#123;attribute_value&#125;: All identities in a workload identity pool with a certain attribute. principalSet://iam.googleapis.com/projects/&#123;project_number&#125;/locations/global/workloadIdentityPools/&#123;pool_id&#125;/*: All identities in a workload identity pool. deleted:user:&#123;emailid&#125;?uid=&#123;uniqueid&#125;: An email address (plus unique identifier) representing a user that has been recently deleted. For example, alice@example.com?uid=123456789012345678901. If the user is recovered, this value reverts to user:&#123;emailid&#125; and the recovered user retains the role in the binding. deleted:serviceAccount:&#123;emailid&#125;?uid=&#123;uniqueid&#125;: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901. If the service account is undeleted, this value reverts to serviceAccount:&#123;emailid&#125; and the undeleted service account retains the role in the binding. deleted:group:&#123;emailid&#125;?uid=&#123;uniqueid&#125;: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, admins@example.com?uid=123456789012345678901. If the group is recovered, this value reverts to group:&#123;emailid&#125; and the recovered group retains the role in the binding. deleted:principal://iam.googleapis.com/locations/global/workforcePools/&#123;pool_id&#125;/subject/&#123;subject_attribute_value&#125;: Deleted single identity in a workforce identity pool. For example, deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value.</td>
</tr>
<tr>
    <td><CopyableCode code="role" /></td>
    <td><code>string</code></td>
    <td>Role that is assigned to the list of members, or principals. For example, roles/viewer, roles/editor, or roles/owner.For an overview of the IAM roles and permissions, see the IAM documentation (https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see here (https://cloud.google.com/iam/docs/understanding-roles).</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#folders_locations_buckets_views_get_iam_policy"><CopyableCode code="folders_locations_buckets_views_get_iam_policy" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td></td>
    <td>Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_buckets_views_get_iam_policy"><CopyableCode code="organizations_locations_buckets_views_get_iam_policy" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td></td>
    <td>Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.</td>
</tr>
<tr>
    <td><a href="#projects_locations_buckets_views_get_iam_policy"><CopyableCode code="projects_locations_buckets_views_get_iam_policy" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td></td>
    <td>Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.</td>
</tr>
<tr>
    <td><a href="#locations_buckets_views_get_iam_policy"><CopyableCode code="locations_buckets_views_get_iam_policy" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-resource"><code>resource</code></a></td>
    <td></td>
    <td>Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.</td>
</tr>
<tr>
    <td><a href="#folders_locations_buckets_views_set_iam_policy"><CopyableCode code="folders_locations_buckets_views_set_iam_policy" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td></td>
    <td>Sets the access control policy on the specified resource. Replaces any existing policy.Can return NOT_FOUND, INVALID_ARGUMENT, and PERMISSION_DENIED errors.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_buckets_views_set_iam_policy"><CopyableCode code="organizations_locations_buckets_views_set_iam_policy" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td></td>
    <td>Sets the access control policy on the specified resource. Replaces any existing policy.Can return NOT_FOUND, INVALID_ARGUMENT, and PERMISSION_DENIED errors.</td>
</tr>
<tr>
    <td><a href="#projects_locations_buckets_views_set_iam_policy"><CopyableCode code="projects_locations_buckets_views_set_iam_policy" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td></td>
    <td>Sets the access control policy on the specified resource. Replaces any existing policy.Can return NOT_FOUND, INVALID_ARGUMENT, and PERMISSION_DENIED errors.</td>
</tr>
<tr>
    <td><a href="#locations_buckets_views_set_iam_policy"><CopyableCode code="locations_buckets_views_set_iam_policy" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-resource"><code>resource</code></a></td>
    <td></td>
    <td>Sets the access control policy on the specified resource. Replaces any existing policy.Can return NOT_FOUND, INVALID_ARGUMENT, and PERMISSION_DENIED errors.</td>
</tr>
<tr>
    <td><a href="#folders_locations_buckets_views_test_iam_permissions"><CopyableCode code="folders_locations_buckets_views_test_iam_permissions" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-foldersId"><code>foldersId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-bucketsId"><code>bucketsId</code></a>, <a href="#parameter-viewsId"><code>viewsId</code></a></td>
    <td></td>
    <td>Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a NOT_FOUND error.Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.</td>
</tr>
<tr>
    <td><a href="#locations_buckets_views_test_iam_permissions"><CopyableCode code="locations_buckets_views_test_iam_permissions" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-resource"><code>resource</code></a></td>
    <td></td>
    <td>Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a NOT_FOUND error.Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_buckets_views_test_iam_permissions"><CopyableCode code="organizations_locations_buckets_views_test_iam_permissions" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-organizationsId"><code>organizationsId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-bucketsId"><code>bucketsId</code></a>, <a href="#parameter-viewsId"><code>viewsId</code></a></td>
    <td></td>
    <td>Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a NOT_FOUND error.Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.</td>
</tr>
<tr>
    <td><a href="#projects_locations_buckets_views_test_iam_permissions"><CopyableCode code="projects_locations_buckets_views_test_iam_permissions" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-bucketsId"><code>bucketsId</code></a>, <a href="#parameter-viewsId"><code>viewsId</code></a></td>
    <td></td>
    <td>Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a NOT_FOUND error.Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-bucketsId">
    <td><CopyableCode code="bucketsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-buckets_id">
    <td><CopyableCode code="buckets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: bucketsId)</td>
</tr>
<tr id="parameter-foldersId">
    <td><CopyableCode code="foldersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-organizationsId">
    <td><CopyableCode code="organizationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-resource">
    <td><CopyableCode code="resource" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-viewsId">
    <td><CopyableCode code="viewsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-views_id">
    <td><CopyableCode code="views_id" /></td>
    <td><code>string</code></td>
    <td> (wire: viewsId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="folders_locations_buckets_views_get_iam_policy"
    values={[
        { label: 'folders_locations_buckets_views_get_iam_policy', value: 'folders_locations_buckets_views_get_iam_policy' },
        { label: 'organizations_locations_buckets_views_get_iam_policy', value: 'organizations_locations_buckets_views_get_iam_policy' },
        { label: 'projects_locations_buckets_views_get_iam_policy', value: 'projects_locations_buckets_views_get_iam_policy' },
        { label: 'locations_buckets_views_get_iam_policy', value: 'locations_buckets_views_get_iam_policy' }
    ]}
>
<TabItem value="folders_locations_buckets_views_get_iam_policy">

Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.

```sql
SELECT
condition,
members,
role
FROM google.logging.views_iam_policies
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND views_id = '{{ views_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_buckets_views_get_iam_policy">

Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.

```sql
SELECT
condition,
members,
role
FROM google.logging.views_iam_policies
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND views_id = '{{ views_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_buckets_views_get_iam_policy">

Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.

```sql
SELECT
condition,
members,
role
FROM google.logging.views_iam_policies
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND views_id = '{{ views_id }}' -- required
;
```
</TabItem>
<TabItem value="locations_buckets_views_get_iam_policy">

Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.

```sql
SELECT
condition,
members,
role
FROM google.logging.views_iam_policies
WHERE resource = '{{ resource }}' -- required
;
```
</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="folders_locations_buckets_views_set_iam_policy"
    values={[
        { label: 'folders_locations_buckets_views_set_iam_policy', value: 'folders_locations_buckets_views_set_iam_policy' },
        { label: 'organizations_locations_buckets_views_set_iam_policy', value: 'organizations_locations_buckets_views_set_iam_policy' },
        { label: 'projects_locations_buckets_views_set_iam_policy', value: 'projects_locations_buckets_views_set_iam_policy' },
        { label: 'locations_buckets_views_set_iam_policy', value: 'locations_buckets_views_set_iam_policy' }
    ]}
>
<TabItem value="folders_locations_buckets_views_set_iam_policy">

Sets the access control policy on the specified resource. Replaces any existing policy.Can return NOT_FOUND, INVALID_ARGUMENT, and PERMISSION_DENIED errors.

```sql
REPLACE google.logging.views_iam_policies
SET 
data__policy = '{{ policy }}',
data__updateMask = '{{ updateMask }}'
WHERE 
folders_id = '{{ folders_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
AND views_id = '{{ views_id }}' --required
RETURNING
bindings,
etag,
version;
```
</TabItem>
<TabItem value="organizations_locations_buckets_views_set_iam_policy">

Sets the access control policy on the specified resource. Replaces any existing policy.Can return NOT_FOUND, INVALID_ARGUMENT, and PERMISSION_DENIED errors.

```sql
REPLACE google.logging.views_iam_policies
SET 
data__policy = '{{ policy }}',
data__updateMask = '{{ updateMask }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
AND views_id = '{{ views_id }}' --required
RETURNING
bindings,
etag,
version;
```
</TabItem>
<TabItem value="projects_locations_buckets_views_set_iam_policy">

Sets the access control policy on the specified resource. Replaces any existing policy.Can return NOT_FOUND, INVALID_ARGUMENT, and PERMISSION_DENIED errors.

```sql
REPLACE google.logging.views_iam_policies
SET 
data__policy = '{{ policy }}',
data__updateMask = '{{ updateMask }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
AND views_id = '{{ views_id }}' --required
RETURNING
bindings,
etag,
version;
```
</TabItem>
<TabItem value="locations_buckets_views_set_iam_policy">

Sets the access control policy on the specified resource. Replaces any existing policy.Can return NOT_FOUND, INVALID_ARGUMENT, and PERMISSION_DENIED errors.

```sql
REPLACE google.logging.views_iam_policies
SET 
data__policy = '{{ policy }}',
data__updateMask = '{{ updateMask }}'
WHERE 
resource = '{{ resource }}' --required
RETURNING
bindings,
etag,
version;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="folders_locations_buckets_views_test_iam_permissions"
    values={[
        { label: 'folders_locations_buckets_views_test_iam_permissions', value: 'folders_locations_buckets_views_test_iam_permissions' },
        { label: 'locations_buckets_views_test_iam_permissions', value: 'locations_buckets_views_test_iam_permissions' },
        { label: 'organizations_locations_buckets_views_test_iam_permissions', value: 'organizations_locations_buckets_views_test_iam_permissions' },
        { label: 'projects_locations_buckets_views_test_iam_permissions', value: 'projects_locations_buckets_views_test_iam_permissions' }
    ]}
>
<TabItem value="folders_locations_buckets_views_test_iam_permissions">

Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a NOT_FOUND error.Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.

```sql
EXEC google.logging.views_iam_policies.folders_locations_buckets_views_test_iam_permissions 
@foldersId='{{ foldersId }}' --required, 
@locationsId='{{ locationsId }}' --required, 
@bucketsId='{{ bucketsId }}' --required, 
@viewsId='{{ viewsId }}' --required 
@@json=
'{
"permissions": "{{ permissions }}"
}'
;
```
</TabItem>
<TabItem value="locations_buckets_views_test_iam_permissions">

Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a NOT_FOUND error.Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.

```sql
EXEC google.logging.views_iam_policies.locations_buckets_views_test_iam_permissions 
@resource='{{ resource }}' --required 
@@json=
'{
"permissions": "{{ permissions }}"
}'
;
```
</TabItem>
<TabItem value="organizations_locations_buckets_views_test_iam_permissions">

Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a NOT_FOUND error.Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.

```sql
EXEC google.logging.views_iam_policies.organizations_locations_buckets_views_test_iam_permissions 
@organizationsId='{{ organizationsId }}' --required, 
@locationsId='{{ locationsId }}' --required, 
@bucketsId='{{ bucketsId }}' --required, 
@viewsId='{{ viewsId }}' --required 
@@json=
'{
"permissions": "{{ permissions }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_buckets_views_test_iam_permissions">

Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a NOT_FOUND error.Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.

```sql
EXEC google.logging.views_iam_policies.projects_locations_buckets_views_test_iam_permissions 
@projectsId='{{ projectsId }}' --required, 
@locationsId='{{ locationsId }}' --required, 
@bucketsId='{{ bucketsId }}' --required, 
@viewsId='{{ viewsId }}' --required 
@@json=
'{
"permissions": "{{ permissions }}"
}'
;
```
</TabItem>
</Tabs>
